<template>
    <div class="alert alert-success alert-dismissible mb-4" v-if="subscription_succeed">
        🎉 Congratulations - Your account has been upgraded
        <button type="button" class="btn-close" @click="subscription_succeed = false"></button>
    </div>
    <div class="d-block d-sm-flex align-items-center mb-4">
        <div class="avatar mx-auto mx-sm-0 mb-3 mb-sm-0">
            <img :src="avatar" v-if="avatar"
                 class="img-fluid" alt="profile">
            <font-awesome-icon icon="user" v-else/>
        </div>
        <div class="text-center text-sm-start ms-2">
            <h3>{{ username && `${username}'s` || 'My' }} Dashboard</h3>
            <p class="text-muted small mb-0">
                <span class="d-block d-sm-inline-block">Active Followers:
                    <b id="active-followers" class="text-dark">{{ formattedNumber(active_followers) }}</b>
                </span>
                <span class="ms-0 ms-sm-3 d-block d-sm-inline-block">Expired Followers:
                    <b id="expired-followers" class="text-dark">{{ formattedNumber(expired_followers) }}</b>
                </span>
                <span class="ms-0 ms-sm-3 d-block d-sm-inline-block">Following:
                    <b id="following-followers" class="text-dark">{{ formattedNumber(following) }}</b>
                </span>
            </p>
        </div>
    </div>

    <div class="alert alert-danger message" v-if="!isChrome">
        <span class="text-muted"><font-awesome-icon icon="triangle-exclamation" /></span>
        This tool uses a google chrome extension to work. Please log in on a desktop version of google chrome
    </div>

    <div v-if="!installed">
        <p>
            Please install the chrome extension and follow the onscreen instructions to start following users.
        </p>
        <p v-if="chrome_store">
            <a :href="chrome_store" class="btn btn-primary" target="_blank">INSTALL EXTENSION</a>
        </p>
        <p class="text-muted fst-italic" v-if="chrome_store">
            Please note, because this is a new extension you may get a "warning" when installing,
            this is normal for all extensions from new developers.
            When you click continue you will see confirmation from google
            that the extension can only access information from the web pages needed to work,
            followof.com and onlyfans.com.</p>
        <p>If you have any question,
            please <router-link :to="{name: 'feedback'}" class="text-primary">contact us</router-link>
        </p>
    </div>
    <div v-else>
        <div v-if="!subscription || subscription.trial_end">
            <!--<p>
                Fans followed:
                <span class="fw-bold text-danger">
                    <span id="total-followed">{{ total_followed }}</span>/{{ free_follow_limit }} Free Trial Limit
                </span>
            </p>-->
            <p v-if="(subscription || {}).trial_end">
                <span v-if="trial_end">
                    Unlimited Free Trial Remaining:
                    <span class="text-success fw-bold">{{ countdown(trial_end) }}</span>
                </span>
                <span v-else>
                    Unlimited Free Trial has expired.
                </span>
            </p>
            <p v-else-if="trial_start">
                Unlimited Free Trial has expired.
            </p>
            <p>
                <button class="btn btn-primary" @click="router.push({name: 'upgrade'})">
                    UPGRADE TO UNLIMITED
                </button>
            </p>
        </div>
        <p class="text-primary fw-bold" v-else-if="subscription.expires_on">
            Subscription expires on {{ formattedDate(subscription.expires_on) }}.
        </p>
        <div id="tool-settings" class="collapse" :class="{'show': !hideToolSettings}">
            <p>
                Fans followed today:
                <span class="fw-bold">
                    <span id="today-followed">{{ today_followed }}</span>.
                    <span v-if="hit_daily_limit">Hit Daily Limit</span>
                </span>
            </p>
            <div class="mb-4">
                <label class="follow-tool-switch mb-2">
                    Follow tool:
                    <span class="form-switch ms-2">
                        <input type="checkbox" id="follow-tool" class="form-check-input"
                               v-model="follow_tool" @change="saveChange"/>
                    </span>
                    <span id="follow-tool-label" class="fw-bold ms-2"
                          :class="{'text-danger': !follow_tool}">
                        {{ follow_tool && 'Active' || 'Inactive' }}
                    </span>
                </label>
                <p class="text-muted small">The tool can only follow fans when chrome is open</p>
            </div>
            <div class="d-md-flex mb-4 mb-md-2">
                <label class="d-flex align-items-center mb-2">
                    Follow Active Subs:
                    <span class="fw-bold ms-2" :class="{'text-danger': !follow_active_subs}">
                        {{ follow_active_subs && 'On' || 'Off' }}
                    </span>
                    <span class="form-switch ms-2">
                        <input type="checkbox" class="form-check-input"
                               v-model="follow_active_subs" @change="saveChange"/>
                    </span>
                </label>
                <label class="d-flex align-items-center ms-0 ms-md-3 mb-2">
                    Follow Expired Subs:
                    <span class="fw-bold ms-2" :class="{'text-danger': !follow_expired_subs}">
                        {{ follow_expired_subs && 'On' || 'Off' }}
                    </span>
                    <span class="form-switch ms-2">
                        <input type="checkbox" class="form-check-input"
                               v-model="follow_expired_subs" @change="saveChange"/>
                    </span>
                </label>
            </div>
            <div class="d-md-flex mb-4 mb-md-2">
                <div class="mb-2">
                    <label class="d-flex align-items-center">
                        Give Priority to:
                        <select class="custom-control py-1 ms-2" style="width: 100px;"
                                v-model="follow_priority" @change="saveChange(), error_bag.follow_priority =''">
                            <option value="expired">Expired</option>
                            <option value="active">Active</option>
                        </select>
                    </label>
                    <span class="d-block text-danger small">{{ error_bag.follow_priority }}</span>
                </div>
                <div class="ms-0 ms-md-3 mb-2">
                    <label class="d-flex align-items-center">
                        and
                        <select class="custom-control py-1 ms-2" style="width: 120px;"
                                v-model="follow_order" @change="saveChange(), error_bag.follow_order =''">
                            <option value="0">Oldest Fans</option>
                            <option value="1">Newest Fans</option>
                            <option value="2">Most Spent</option>
                            <option value="3">Last Online</option>
                        </select>
                    </label>
                    <span class="d-block text-danger small">{{ error_bag.follow_order }}</span>
                </div>
            </div>
            <div class="mb-4">
                <label class="mb-2">
                    Maximum fans to follow a day
                    <input type="number" class="custom-control py-1 ms-0 ms-md-2" min="0"
                           placeholder="-" style="width: 100px;"
                           v-model="daily_max_follow" @change="saveChange" @input="validateDailyMaxFollow">
                    <span class="d-block text-danger small">{{ error_bag.daily_max_follow }}</span>
                </label>
                <p class="text-muted small">
                    Leave empty(-) to follow the maximum amount of fans until you hit daily onlyfans limit
                </p>
            </div>
            <div>
                <div class="d-md-flex">
                    <label class="d-flex align-items-center mb-2">
                        Scan for new <br class="d-sm-none"> subs to follow:
                        <span id="scan-tool-label" class="fw-bold ms-2" :class="{'text-danger': !scan_tool}">
                            {{ scan_tool ? 'On' : 'Off' }}
                        </span>
                        <span class="form-switch ms-2">
                            <input type="checkbox" id="scan-tool" class="form-check-input"
                                   v-model="scan_tool" @change="saveChange"/>
                        </span>
                    </label>
                    <div class="ms-0 ms-md-3 mb-2">
                        <label class="d-flex align-items-center">
                            <span class="fw-bold">Every:</span>
                            <select id="scan-interval" class="custom-control py-1 ms-2" style="width: 100px;"
                                    v-model="scan_interval" @change="saveChange(), error_bag.scan_interval =''">
                                <option v-for="(value, key) in scan_intervals"
                                        :key="key" :value="key">{{ value }}</option>
                            </select>
                        </label>
                        <span class="d-flex text-danger small">{{ error_bag.scan_interval }}</span>
                    </div>
                </div>
                <p class="text-muted small">
                    Last follower scan: <span id="scanned-at">{{ formattedDateTime(scanned_at) }}</span>
                </p>
            </div>
            <div class="mb-4">
                <label class="follow-tool-switch mb-2">
                    Time waster helper:
                    <span class="form-switch ms-2">
                        <input type="checkbox" class="form-check-input"
                               v-model="time_waster_helper" @change="saveChange"/>
                    </span>
                    <span class="fw-bold ms-2"
                          :class="{'text-danger': !time_waster_helper}">
                        {{ time_waster_helper && 'Active' || 'Inactive' }}
                    </span>
                </label>
                <p class="text-muted small">
                    At the top of the inbox it will show if the fan has an expired subscription, resub on and past spend to you.
                </p>
            </div>
        </div>
        <h6 data-bs-toggle="collapse" data-bs-target="#tool-settings"
            :class="{'collapsed': hideToolSettings}" @click="toggleToolSettings">
            <span class="arrow-down text-muted float-start me-2">
                <font-awesome-icon icon="angle-down" />
            </span>
            <span class="collapsed-hide-text toggle-text">Hide</span>
            <span class="collapsed-show-text toggle-text">Show</span>
            Tool Settings
        </h6>

        <div class="position-relative mt-4" :class="{'full-screen': full_screen}">
            <div v-if="loadingSubs"
                style="position:absolute;width:calc(100% + 4rem);height:100%;top:0;left:0;z-index:1;color:#000;text-align:center;padding-top:10rem;margin-left:-2rem;margin-right:-2rem;">
                <font-awesome-icon icon="spinner" size="3x" spin-pulse />
            </div>
            <a href="javascript:void(0)" class="btn-zoom text-primary" @click="full_screen = !full_screen">
                <font-awesome-icon icon="minimize" size="2x" v-if="full_screen"/>
                <font-awesome-icon icon="maximize" size="2x" v-else/>
            </a>
            <ag-grid-vue
                ref="agGridTable"
                class="ag-theme-alpine vh-100"
                :enableCellTextSelection="true"
                :animateRows="true"
                :modules="modules"
                :defaultColDef="defaultColDef"
                :gridOptions="gridOptions"
                :columnDefs="columnDefs"
                :rowData="subs"
                :context="context"
                @grid-ready="onGridReady"
            >
            </ag-grid-vue>
        </div>
        <button id="updateSubButton" class="d-none" @click="updateSub"
                data-sub="" data-status="" />
    </div>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import NameCell from '../../components/grid/cell/sub-name'
import AvatarCell from '../../components/grid/cell/avatar'
import MoneySpentCell from '../../components/grid/cell/sub-money-spent'
import MoneySpentTooltip from '../../components/grid/tooltip/money-spent'
import LastSeenHeader from '../../components/grid/header/last-seen'
import LastSeeTooltip from '../../components/grid/tooltip/last-seen'
import StatusCell from '../../components/grid/cell/sub-status'
import ActionCell from '../../components/grid/cell/sub-action'
import SelectFilter from '../../components/grid/filter/select'
import { defaultColDef, valueFormatter, comparator, filterParams } from '@/lib/ag-grid'
const modules = ref([ClientSideRowModelModule])
const gridOptions = {
    tooltipShowDelay: 0,
}
const columnDefs = ref([
    {
        headerName: '',
        field: 'avatar',
        sortable: false,
        width: 66,
        cellRenderer: AvatarCell,
    },
    {
        headerName: 'Name',
        field: 'name',
        wrapText: true,
        autoHeight: true,
        filter: true,
        filterParams: {textMatcher: filterParams.textMatcher},
        width: 180,
        cellRenderer: NameCell,
    },
    {
        headerName: 'Sub Status',
        field: 'active',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Active', 'Expired']
        },
        width: 105,
    },
    {
        headerName: 'Rebill',
        field: 'rebill',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['-', 'On', 'Off']
        },
        width: 80,
    },
    {
        headerName: 'Sign Up',
        field: 'subscribe_at',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 130,
    },
    {
        headerName: 'Canceled / Renews',
        field: 'expired_at',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 140,
    },
    {
        headerName: 'Total Duration',
        field: 'duration',
        comparator: comparator.durationComparator,
        filter: true,
        width: 125,
    },
    {
        headerName: 'Money Spent',
        field: 'totalSumm',
        width: 120,
        cellRenderer: MoneySpentCell,
        tooltipField: 'totalSumm',
        tooltipComponent: MoneySpentTooltip,
    },
    {
        headerName: 'Action',
        field: 'status',
        filter: true,
        floatingFilterComponent: SelectFilter,
        floatingFilterComponentParams: {
            availableValues: ['Followed', 'Pending', 'Skipped - Force', 'Skipped - Premium', 'Skipped - Error']
        },
        width: 175,
        cellRenderer: StatusCell,
    },
    {
        headerName: 'Last Seen',
        headerComponent: LastSeenHeader,
        field: 'last_seen',
        valueFormatter: valueFormatter.dateFormat,
        comparator: comparator.dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: comparator.dateComparator},
        width: 130,
        headerTooltip: 'Last Seen',
        tooltipComponent: LastSeeTooltip,
    },
    {
        headerName: '',
        sortable: false,
        wrapText: true,
        autoHeight: true,
        width: 200,
        cellRenderer: ActionCell,
    }
])


const onGridReady = params => {
    params.columnApi.applyColumnState({ state: [{ colId: 'subscribe_at', sort: 'desc' }] })
}

import { ref, computed, onBeforeMount, onMounted, watchEffect } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import storage from '@/service/storage'
import {
    formattedNumber, formattedDate, formattedDateTime,
    checkBrowser, countdown
} from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const isChrome = checkBrowser()
const hideToolSettings = ref(storage.get('hideToolSettings'))
const toggleToolSettings = () => {
    storage.set('hideToolSettings', !storage.get('hideToolSettings'))
}

const subscription_succeed = ref(false)
const username = computed(() => (store.getters.user || {}).username),
    avatar = computed(() => (store.getters.user || {}).avatar)
const active_followers = ref('-'), expired_followers = ref('-'), following = ref('-')
const installed = ref(false)
const chrome_store = computed(() => store.getters.setting('chrome_store'))
const subscription = computed(() => store.getters.subscription)
const trial_start = computed(() => (store.getters.user || {}).trial_start), trial_end = ref(0)
//const free_follow_limit = computed(() => store.getters.setting('free_follow_limit'))
const total_followed = ref(0)
const today_followed = ref(0), hit_daily_limit = ref(false)
const follow_tool = ref(true)
const follow_active_subs = ref(true), follow_expired_subs = ref(true),
    follow_priority = ref('expired'), follow_order = ref(0)
const daily_max_follow = ref('')
const scan_tool = ref(true), scan_interval = ref(172800000), scan_intervals = ref({172800000: '2 days'})
const scanned_at = ref('-')
const time_waster_helper = ref(false)

const full_screen = ref(false)
const subs = ref([]), loadingSubs = ref(true)
const error_bag = ref(initErrors())

const startCountdown = time => {
    if ((trial_end.value = time)) {
        setTimeout(() => startCountdown(time - 1), 1000)
    }
}
watchEffect(() => {
    if ((store.getters.subscription || {}).trial_end) {
        startCountdown((store.getters.subscription || {}).trial_end)
    }
})

const context = ref({})
onBeforeMount(() => {
    context.value = {
        changeUser: changeUser
    }
    request.dashboard().then(({ data }) => {
        active_followers.value  = data.active_followers
        expired_followers.value = data.expired_followers
        following.value         = data.following
        follow_tool.value       = data.follow_tool
        follow_active_subs.value = data.follow_active_subs
        follow_expired_subs.value = data.follow_expired_subs
        follow_priority.value   = data.follow_priority
        follow_order.value      = data.follow_order
        daily_max_follow.value  = data.daily_max_follow
        scan_tool.value         = data.scan_tool
        scan_interval.value     = data.scan_interval
        scan_intervals.value    = data.scan_intervals
        scanned_at.value        = data.scanned_at
        time_waster_helper.value = data.time_waster_helper

        installed.value         = data.installed
        total_followed.value    = data.total_followed
        today_followed.value    = data.followed_active + data.followed_expired
        hit_daily_limit.value   = daily_max_follow.value && daily_max_follow.value <= today_followed.value
    })
    request.subs().then(({ data }) => {
        subs.value = data
        loadingSubs.value= false
    })
})
onMounted(() => {
    if (store.getters.subscription_success) {
        subscription_succeed.value = true
        store.dispatch('unsetSubscriptionSuccess')
    }
})

function initErrors() {
    return {
        follow_priority: '',
        follow_order: '',
        daily_max_follow: '',
        scan_interval: '',
    }
}

const validateDailyMaxFollow = () => {
    if (daily_max_follow.value < 0) {
        error_bag.value.daily_max_follow = 'The daily max follow must be greater than 0.';
    } else if (daily_max_follow.value === 0) {
        error_bag.value.daily_max_follow = 'You cannot follow any subs. If you want to stop follow, please switch off follow tool instead of.'
    } else {
        error_bag.value.daily_max_follow = ''
    }
}

const saveChange = () => {
    request.saveProfile({
        follow_tool: follow_tool.value,
        follow_active_subs: follow_active_subs.value,
        follow_expired_subs: follow_expired_subs.value,
        follow_priority: follow_priority.value,
        follow_order: follow_order.value,
        daily_max_follow: daily_max_follow.value,
        scan_tool: scan_tool.value,
        scan_interval: scan_interval.value,
        time_waster_helper: time_waster_helper.value,
    }).catch(({ response }) => {
        if (response && response.data) {
            if (response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            }
        }
    })
}

const changeUser = subId => {
    request.udpateSub({
        sub_id: subId
    }).then(({ data }) => {
        const elem = document.getElementById('updateSubButton')
        elem.dataset.sub = subId
        elem.dataset.status = data.status
        elem.click()
    })
}

const updateSub = e => {
    const subId = e.target.dataset.sub,
        status = e.target.dataset.status
    if (subId && status) {
        subs.value = subs.value.map(sub => {
            sub.sub_id == subId && (sub.status = status)
            return sub
        })
    }
}
</script>
