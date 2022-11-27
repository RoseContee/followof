<template>
    <div class="d-flex align-items-center mb-4">
        <div class="user-avatar">
            <font-awesome-icon icon="far fa-circle-user" />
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
        <p>
            <a :href="chrome_store" class="btn btn-primary" target="_blank" v-if="chrome_store">INSTALL EXTENSION</a>
        </p>
        <p>If you have any question, please <a href="javascript:void(0)" class="text-primary">contact us</a></p>
    </div>
    <div v-else>
        <p class="text-primary fw-bold" v-if="subscription">
            Subscription expires in {{ getUTCDate(subscription.expired_at) }}.
        </p>
        <div v-if="!subscription || subscription.follow_limit">
            <p>Fans followed: <span class="fw-bold text-danger">{{ follow_limit_info }}</span></p>
            <p>
                <button class="btn btn-primary" @click="router.push({name: 'upgrade'})">
                    UPGRADE {{ !subscription && 'TO UNLIMITED FOLLOWS' || 'PLAN' }}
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
    <div class="table-responsive">
        <table class="table table-hover">
            <thead>
            <tr>
                <th></th>
                <th>Name</th>
                <th>Sub Status</th>
                <th>Sign Up</th>
                <th>Canceled</th>
                <th>Total Duration</th>
                <th>Money Spent</th>
                <th>Last Seen</th>
                <th>Action</th>
            </tr>
            <tr>
                <th>
                    <font-awesome-icon icon="search" />
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <select class="custom-control">
                        <option value=""></option>
                        <option value="active">Active</option>
                        <option value="expired">Expired</option>
                    </select>
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <input class="custom-control" />
                </th>
                <th>
                    <select class="custom-control">
                        <option value=""></option>
                        <option value="followed">Followed</option>
                        <option value="skipped">Skipped</option>
                        <option value="pending">Pending</option>
                    </select>
                </th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(sub, index) in subs" :key="index">
                <td></td>
                <td>
                    Name<br>
                    <span class="text-muted small">@username</span>
                </td>
                <td>Active</td>
                <td>
                    2nd Dec, 2021
                </td>
                <td>
                    <div class="text-center">-</div>
                </td>
                <td>
                    9 months
                </td>
                <td>
                    $120
                </td>
                <td>
                    11st Nov, 2022
                </td>
                <td>
                    <span class="info success">
                        Followed
                    </span>
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { formattedNumber, getUTCDate } from '@/lib/helpers'
import request from '@/axios/request/user/auth'

const store = useStore()
const router = useRouter()

const me = computed(() => store.getters.user)
const username = ref()
const active_followers = ref('-'), expired_followers = ref('-'), following = ref('-')
const installed = ref()
const chrome_store = computed(() => store.getters.setting('chrome_store'))
const subscription = computed(() => me && me.value.subscription)
const total_followed = ref(0)
const follow_limit_info = computed(() => {
    const follow_limit = subscription.value
        && subscription.value.follow_limit
        || store.getters.setting('free_follow_limit')
    const total_followed = Math.min(total_followed.value, follow_limit)
    return `${total_followed}/${follow_limit} Limit`
})
const today_followed = ref(0), hit_daily_limit = ref()
const follow_tool = ref(true)
const follow_active_subs = ref(true), follow_expired_subs = ref(true), follow_priority = ref('expired')
const daily_max_follow = ref('')
const scan_tool = ref(true), scan_interval = ref(172800000), scan_intervals = ref({172800000: '2 days'})
const scanned_at = ref('-')

const subs = ref([])
const error_bag = ref(initErrors())

onMounted(() => {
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
    request.subs().then(({ data }) => {
        subs.value = data.subs.data
    })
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
        error_bag.value.daily_max_follow = 'This value cannot be negative';
    } else if (daily_max_follow.value === 0) {
        error_bag.value.daily_max_follow = 'You cannot follow any subs. If you want to stop follow, please switch off follow tool instead of.'
    } else {
        error_bag.value.daily_max_follow = ''
    }
}

const saveChange = () => {
    const payload = {
        follow_tool: follow_tool.value,
        follow_active_subs: follow_active_subs.value,
        follow_expired_subs: follow_expired_subs.value,
        follow_priority: follow_priority.value,
        daily_max_follow: daily_max_follow.value,
        scan_tool: scan_tool.value,
        scan_interval: scan_interval.value,
    }
    request.saveProfile(payload).catch(({ response }) => {
        if (response && response.data) {
            const bag = initErrors(), errors = response.data.errors
            for (const field in errors) bag[field] = errors[field][0]
            error_bag.value = bag
        }
    })
}
</script>
