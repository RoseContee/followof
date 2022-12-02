<template>
    <div class="d-flex align-items-center mb-4">
        <div class="avatar">
            <img :src="avatar" v-if="avatar"
                 class="img-fluid" alt="profile">
            <font-awesome-icon icon="user" v-else/>
        </div>
        <div class="ms-2">
            <h3>{{ username && `${username}'s` || 'My' }} Dashboard</h3>
            <p class="text-muted small mb-0">
                <span>Active Followers: {{ formattedNumber(active_followers) }}</span>
                <span class="ms-3">Expired Followers: {{ formattedNumber(expired_followers) }}</span>
                <span class="ms-3">Following: {{ formattedNumber(following) }}</span>
            </p>
        </div>
    </div>

    <div v-if="!installed">
        <p>
            Please install the chrome extension and follow the onscreen instructions to start following users.
        </p>
        <p v-if="chrome_store">
            <a :href="chrome_store" class="btn btn-primary" target="_blank">INSTALL EXTENSION</a>
        </p>
        <p>If you have any question,
            please <router-link :to="{name: 'contact'}" class="text-primary">contact us</router-link>
        </p>
    </div>
    <div v-else>
        <p class="text-primary fw-bold" v-if="subscription">
            Subscription expires on {{ getUTCDate(subscription.expires_on, true) }}.
        </p>
        <div v-else>
            <p>Fans followed: <span class="fw-bold text-danger">{{ follow_limit_info }}</span></p>
            <p>
                <button class="btn btn-primary" @click="router.push({name: 'upgrade'})">
                    UPGRADE TO UNLIMITED FOLLOWS
                </button>
            </p>
        </div>

        <p>
            Fans followed today:
            <span class="fw-bold">
                {{ today_followed }}.
                <span v-if="hit_daily_limit">Hit Daily Limit</span>
            </span>
        </p>
        <div class="mb-4">
            <label class="follow-tool-switch mb-2">
                Follow tool:
                <span class="form-switch ms-2">
                    <input type="checkbox" class="form-check-input"
                           v-model="follow_tool" @change="saveChange"/>
                </span>
                <span class="fw-bold ms-2" :class="{'text-danger': !follow_tool}">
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
            <div class="ms-0 ms-md-3 mb-2">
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
                    Scan for new subs to follow:
                    <span class="fw-bold ms-2" :class="{'text-danger': !scan_tool}">
                        {{ scan_tool ? 'On' : 'Off' }}
                    </span>
                    <span class="form-switch ms-2">
                        <input type="checkbox" class="form-check-input"
                               v-model="scan_tool" @change="saveChange"/>
                    </span>
                </label>
                <div class="ms-0 ms-md-3 mb-2">
                    <label class="d-flex align-items-center">
                        <span class="fw-bold">Every:</span>
                        <select class="custom-control py-1 ms-2" style="width: 100px;"
                                v-model="scan_interval" @change="saveChange(), error_bag.scan_interval =''">
                            <option v-for="(value, key) in scan_intervals"
                                    :key="key" :value="key">{{ value }}</option>
                        </select>
                    </label>
                    <span class="d-flex text-danger small">{{ error_bag.scan_interval }}</span>
                </div>
            </div>
            <p class="text-muted small">
                Last follower scan: {{ getUTCDate(scanned_at) }}
            </p>
        </div>
    </div>

    <ag-grid-vue
        ref="agGridTable"
        class="ag-theme-alpine w-100 my-4"
        domLayout="autoHeight"
        :animateRows="true"
        :pagination="true"
        :paginationPageSize="25"
        :modules="modules"
        :components="components"
        :defaultColDef="defaultColDef"
        :columnDefs="columnDefs"
        :rowData="subs"
    >
    </ag-grid-vue>
</template>

<script setup>
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model'
import NameCell from '../../partials/grid/name'
import AvatarCell from '../../partials/grid/avatar'
import StatusCell from '../../partials/grid/status'
const modules = ref([ClientSideRowModelModule])
const rowData = computed(() => store.getters['admin/data'])
const components = ref({
    NameCell, AvatarCell, StatusCell
})
const defaultColDef = ref({
    sortable: true,
    resizable: true,
    suppressMenu: true,
    floatingFilter: true,
})
const columnDefs = ref([
    {
        headerName: '',
        field: 'avatar',
        sortable: false,
        width: 66,
        cellRenderer: 'AvatarCell',
    },
    {
        headerName: 'Name',
        field: 'name',
        wrapText: true,
        autoHeight: true,
        filter: true,
        width: 150,
        cellRenderer: 'NameCell',
    },
    {
        headerName: 'Email',
        field: 'email',
        filter: true,
        width: 200,
    },
    {
        headerName: 'Sign Up',
        field: 'subscribed_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 150,
    },
    {
        headerName: 'Canceled',
        field: 'expired_at',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 150,
    },
    {
        headerName: 'Total Duration',
        field: 'duration',
        filter: true,
        width: 150,
    },
    {
        headerName: 'Money Spent',
        field: 'money_spent',
        valueFormatter: currencyFormat,
        filter: true,
        width: 150,
    },
    {
        headerName: 'Action',
        field: 'status',
        filter: true,
        width: 150,
        cellRenderer: 'StatusCell',
    },
    {
        headerName: 'Last Seen',
        field: 'last_seen',
        valueFormatter: dateFormat,
        comparator: dateComparator,
        filter: 'agDateColumnFilter',
        filterParams: {comparator: dateComparator},
        width: 150,
    },
])
function dateFormat(params) {
    return getUTCDate(params.value, true)
}
function dateComparator(value1, value2) {
    return getDateFromTimestamp(value1) - getDateFromTimestamp(value2)
}
function currencyFormat(params) {
    if (params.value === '-') return '-'
    const number = formattedNumber(params.value)
    return number ? `$${number}` : ''
}

import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { getDateFromTimestamp, formattedNumber, getUTCDate } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const username = ref(''),
    avatar = computed(() => (store.getters.user || {}).avatar)
const active_followers = ref('-'), expired_followers = ref('-'), following = ref('-')
const installed = ref(false)
const chrome_store = computed(() => store.getters.setting('chrome_store'))
const subscription = computed(() => store.getters.subscription)
const total_followed = ref(0)
const follow_limit_info = computed(() => {
    const follow_limit = store.getters.setting('free_follow_limit')
    return `${Math.min(total_followed.value, follow_limit)}/${follow_limit} Limit`
})
const today_followed = ref(0), hit_daily_limit = ref(false)
const follow_tool = ref(true)
const follow_active_subs = ref(true), follow_expired_subs = ref(true), follow_priority = ref('expired')
const daily_max_follow = ref('')
const scan_tool = ref(true), scan_interval = ref(172800000), scan_intervals = ref({172800000: '2 days'})
const scanned_at = ref('-')

const subs = ref([])
const error_bag = ref(initErrors())

onBeforeMount(() => {
    request.dashboard().then(({ data }) => {
        username.value          = data.username
        active_followers.value  = data.active_followers
        expired_followers.value = data.expired_followers
        following.value         = data.following
        follow_tool.value       = data.follow_tool
        follow_active_subs.value = data.follow_active_subs
        follow_expired_subs.value = data.follow_expired_subs
        follow_priority.value   = data.follow_priority
        daily_max_follow.value  = data.daily_max_follow
        scan_tool.value         = data.scan_tool
        scan_interval.value     = data.scan_interval
        scan_intervals.value    = data.scan_intervals
        scanned_at.value        = data.scanned_at

        installed.value         = data.installed
        total_followed.value    = data.total_followed
        today_followed.value    = data.followed_active + data.followed_expired
        hit_daily_limit.value   = daily_max_follow.value && daily_max_follow.value <= today_followed.value

        store.commit('UPDATE_USER', {
            username: username.value
        })
    })
    request.subs().then(({ data }) => subs.value = data)
})

function initErrors() {
    return {
        follow_priority: '',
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
        daily_max_follow: daily_max_follow.value,
        scan_tool: scan_tool.value,
        scan_interval: scan_interval.value,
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
</script>
