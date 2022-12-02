<template>
    <div class="p-3">
        <spinner v-if="loading" />

        <div v-if="onlyfansStatus === 'loggedout'">
            <div class="row mb-3">
                <div class="col-9">
                    <span class="fw-bold">No Active Onlyfans Session Found</span>
                </div>
                <div class="col-3 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <p class="text-muted small mb-3">
                Please <a class="link" @click="openOnlyfansLogin">log in</a> to your onlyfans account and click "check again".
            </p>
            <p class="mb-3">
                <button class="btn btn-primary btn-sm" :disabled="!validated" @click="checkOnlyfansSession">
                    Check again
                </button>
            </p>
            <p class="text-center mb-0">
                <a class="text-muted small link" @click="openTipPage">
                    Need help? <span class="text-decoration-underline">Ask us!</span>
                </a>
            </p>
        </div>
        <div v-else-if="onlyfansStatus === 'conflict'">
            <div class="row mb-3">
                <div class="col-9">
                    <span class="fw-bold">You cannot register onlyfans account</span>
                </div>
                <div class="col-3 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <p class="text-muted small mb-3" v-html="conflict_message"></p>
            <p class="mb-3">
                <button class="btn btn-primary btn-sm" :disabled="!validated" @click="checkOnlyfansSession">
                    Check again
                </button>
            </p>
            <p class="text-center mb-0">
                <a class="text-muted small link" @click="openTipPage">
                    Need help? <span class="text-decoration-underline">Ask us!</span>
                </a>
            </p>
        </div>
        <div id="main-page" v-else>
            <div class="row mb-4">
                <div class="col-8">
                    <div class="d-flex align-items-center">
                        <div class="avatar">
                            <img :src="onlyfans.avatar" v-if="onlyfans.avatar"
                                class="img-fluid" alt="profile">
                            <font-awesome-icon icon="fa-regular fa-user" v-else/>
                        </div>
                        <div class="ms-2">
                            <p>{{ onlyfans.username }} &nbsp;</p>
                            <p class="mb-0"><a class="link" @click="openDashboard">My Dashboard</a></p>
                        </div>
                    </div>
                </div>
                <div class="col-4 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <div v-if="status === 'init'">
                <p class="small mb-3">Click the button to find all your expired fans</p>
                <button class="btn btn-primary btn-sm btn-rounded" :disabled="!validated" @click="scanAllFans">
                    FIND ALL EXPIRED FANS
                </button>
            </div>
            <div v-else-if="status === 'scanning'">
                <div class="card card-scanning">
                    <div class="card-body">
                        <p class="mb-1">Scanning your expired fans is in progress...</p>
                        <div class="progress">
                            <div class="progress-bar" :style="`width:${progress}%`">{{ progress }}%</div>
                            <img src="@/assets/img/spinner.svg" alt="scanning">
                        </div>
                        <div class="text-end">
                            <button class="btn btn-primary btn-rounded btn-sm" :disabled="!validated" @click="cancelScanFans">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
                <p class="small mt-2 mb-0 text-danger fw-bold">Please do not shut chrome until scanning has finished!</p>
            </div>
            <div v-else-if="['background-scanning', 'ready', 'following'].includes(status)">
                <div class="row mb-3">
                    <div class="col-4 fw-bold">
                        Active Fans: <span class="text-main">{{ formattedNumber(number.active) }}</span>
                    </div>
                    <div class="col-4 fw-bold">
                        Expired Fans: <span class="text-main">{{ formattedNumber(number.expired) }}</span>
                    </div>
                    <div class="col-4 fw-bold">
                        Following: <span class="text-main">{{ formattedNumber(number.following) }}</span>
                    </div>
                </div>
                <p class="mb-3 text-muted" v-if="status === 'background-scanning'">
                    Scanning fans is still running and can take some time to finish depending on how many fans you have,
                    however you can now start following the tool.
                </p>
                <div class="card card-info mb-3">
                    <div class="card-body">
                        <div class="mb-3" v-if="status !== 'following'">
                            <button class="btn btn-primary btn-sm" :disabled="!validated" @click="followingFans">
                                START FOLLOWING FANS
                            </button>
                        </div>
                        <div v-else>
                            <p class="follow-tool-switch">
                                Follow tool:
                                <span class="form-switch ms-1">
                                    <input type="checkbox" class="form-check-input"
                                        v-model="follow_tool" @change="saveChange">
                                </span>
                                <span :class="['fw-bold ms-2', {'text-danger': !follow_tool }]">
                                    {{ follow_tool ? 'Active' : 'Inactive'}}
                                </span>
                            </p>
                            <p class="fw-bold fst-italic">
                                <span v-if="!follow_tool">
                                    Following Fans has stopped
                                </span>
                                <span v-else-if="following === 'limit'">
                                    HIT DAILY ONLYFANS LIMIT
                                </span>
                                <span v-else-if="following === 'no-users'">
                                    No Users Left To Follow
                                </span>
                                <span v-else-if="following === 'reached'">
                                    Reached Free Follow Limit.
                                    <a class="link" @click="openUpgrade">Please Upgrade</a> To Follow More.
                                </span>
                                <span v-else>
                                    Following Fans In Progress...
                                </span>
                            </p>
                        </div>
                        <p class="text-muted">
                            Fans followed today:
                            <span class="text-dark fw-bold">{{ today_followed }}</span>
                            <span class="ms-2 question" @click="tooltip = 'follow'">
                                <font-awesome-icon icon="circle-question" />
                            </span>
                        </p>
                        <p class="mb-0"><a class="link" @click="openDashboard">View Follow History</a></p>
                    </div>
                </div>
                <div v-if="status === 'following' && !subscription">
                    <div class="card card-danger mb-3">
                        <div class="card-body">
                            <p>Free Trial is limited to following
                                <span class="fw-bold">{{ follow_limit }} Fans.</span>
                            </p>
                            <p class="mb-0">
                                <a class="link" @click="openUpgrade">CLICK HERE TO UPGRADE TO UNLIMITED FOLLOWS</a>
                            </p>
                        </div>
                    </div>
                </div>
                <p class="d-flex align-items-center" v-if="status !== 'background-scanning'">
                    Scan for new subs to follow:
                    <span :class="['fw-bold ms-2', {'text-danger': !scan_tool}]">
                        {{ scan_tool ? 'On' : 'Off' }}
                    </span>
                    <span class="form-switch ms-2">
                        <input type="checkbox" class="form-check-input"
                            v-model="scan_tool" @change="saveChange"/>
                    </span>
                    <span v-if="scan_tool">
                        <span class="fw-bold ms-3">Every:</span>
                        <select class="custom-select py-1 ms-2" v-model="scan_interval" @change="saveChange">
                            <option v-for="(value, key) in scan_intervals"
                                :key="key" :value="key">{{ value }}</option>
                        </select>
                        <span class="ms-2 question" @click="tooltip = 'scan'">
                            <font-awesome-icon icon="circle-question" />
                        </span>
                    </span>
                    <button class="btn btn-primary btn-rounded btn-sm ms-3" v-else-if="!scanning"
                        :disabled="!validated" @click="forceScanFans">
                        Scan Fans
                    </button>
                    <button class="btn btn-danger btn-rounded btn-sm ms-3" v-else
                        :disabled="!validated" @click="cancelScanFans">
                        Cancel Scan
                    </button>
                </p>
                <p class="text-muted mb-4">
                    Last scan
                    <span class="text-dark" v-if="status === 'background-scanning' || scanning">
                        <img src="@/assets/img/spinner.svg" class="spinner" alt="scanning"> In Progress
                    </span>
                    <span v-else>{{ onlyfans.scanned_at && `on ${getUTCDate(onlyfans.scanned_at)}` || 'N/A' }}</span>
                </p>
                <p class="text-center text-muted mb-0 small">
                    The tool can only find and follow fans when chrome is open.
                </p>
                <p class="text-center mb-0">
                    <a class="text-muted small link" @click="openTipPage">
                        Need help? <span class="text-decoration-underline">Ask us!</span>
                    </a>
                </p>
            </div>
            <div v-if="tooltip">
                <div class="tooltip-modal">
                    <div class="alert" v-if="tooltip === 'follow'">
                        <p>The tool will automatically follow the maximum daily amount of fans
                            allowed by onlyfans each day if chrome is open.</p>
                        <p>It will follow fans at a natural and random timing
                            so it's not possible to see that it's automated.</p>
                        <p>You can change these settings
                            on <a class="link" @click="openDashboard">your dashboard</a></p>
                        <div class="text-center mt-3">
                            <span class="text-muted cursor-pointer" @click="tooltip = ''">Close</span>
                        </div>
                    </div>
                    <div class="alert" v-else>
                        <p>The scan delay will start after your current scan finishes.</p>
                        <p>To find new fans, we need to scan ALL of your followers each time we run a scan.</p>
                        <p>If you have many followers, recommend scanning less frequently,
                            once a week is often more than enough to give you enough fans
                            to follow due to OF daily follow limits</p>
                        <div class="text-center mt-3">
                            <span class="text-muted cursor-pointer" @click="tooltip = ''">Close</span>
                        </div>
                    </div>
                </div>
                <div class="loading">
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onBeforeMount, onMounted, computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'
import followofRequest from '@/service/followof'
import onlyfansRequest from '@/service/onlyfans'
import { isToday, formattedNumber, getUTCDate, cloneObject } from '@/lib/utils'

const router = useRouter()

const loading = ref(true)
const loggedIn = ref(true)
const user = ref({})
const onlyfansStatus = ref('loggedout')
const conflict_message = ref('')
const status = ref('init') //init, scanning, background-scanning, ready, following
const progress = ref(0)
const onlyfans = computed(() => user.value && user.value.onlyfans || {})
const number = ref({active: 0, expired: 0, following: 0})
const scanning = ref(false), following = ref('progress'), today_followed = ref(0)
const subscription = computed(() => user.value && user.value.subscription), follow_limit = ref(0)
const follow_tool = ref(true), scan_tool = ref(true)
const scan_intervals = ref({21600000: "6 hours", 172800000: "2 days"}), scan_interval = ref(172800000)
const tooltip = ref('')

const validated = computed(() => !loading.value)

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'AppStatus':
            status.value = message.status || 'init'
            scanning.value = message.scanning
            break
        case 'StartedScanningFans':
            status.value === 'init' && (status.value = 'scanning')
            scanning.value = true
            loading.value = false
            break
        case 'ScanningProgress':
            progress.value = message.progress
            break
        case 'ScanningInBackground':
            status.value === 'scanning' && (status.value = 'background-scanning')
            break
        case 'ScanCompleted':
            ['scanning', 'background-scanning'].includes(status.value) && (status.value = 'ready')
            scanning.value = false
            initHome(user.value = message.me)
            break
        case 'CanceledScanFans':
            if (['scanning', 'background-scanning'].includes(status.value)) {
                status.value = 'init'
                progress.value = 0
            }
            scanning.value = false
            loading.value = false
            break
        case 'StartedFollowingFans':
            status.value = 'following'
            loading.value = false
            break
        case 'FollowedFan':
            initHome(user.value = message.me)
            number.value.following++
            number.value = {...number.value}
            break
        case 'Logout':
            logout()
            break
        case 'OnlyfansLogout':
            onlyfansStatus.value = 'loggedout'
            loading.value = false
            break
    }
})

onBeforeMount(async () => {
    followofRequest.profile().then(async response => {
        if (response.email) {
            user.value = response
            await getOnlyfansInfo()
        } else loggedIn.value = false
    })
})

onMounted(async () => {
})

watchEffect(() => !loggedIn.value && router.push({name: 'login'}))

const openDashboard = () => followofRequest.open('/dashboard')
const openTipPage = () => followofRequest.open('/faq')
const openUpgrade = () => followofRequest.open('/upgrade')
const openOnlyfansLogin = () => onlyfansRequest.open()

const logout = () => {
    browser.save({access_token: null, me: {}})
    loggedIn.value = false
}

const initHome = async me => {
    if (!me.onlyfans) return
    follow_limit.value = `${me.total_followed}/${me.follow_limit}`
    today_followed.value = me.onlyfans.followed_active + me.onlyfans.followed_expired
    if (me.follow_limit && me.total_followed >= me.follow_limit) {
        following.value = 'reached'
    } else if (me.daily_max_follow && me.daily_max_follow <= today_followed.value) {
        following.value = 'limit'
    } else {
        const {scan, follow} = await browser.get({scan: {fans: []}, follow: {fans: []}})
        if ((follow.onlyfans_id === me.onlyfans.id && follow.fans.length)
            || (scan.onlyfans_id === me.onlyfans.id && scan.fans.length)
        ) {
            following.value = 'progress'
        } else {
            following.value = 'no-users'
        }
    }
}

const getOnlyfansInfo = async () => {
    const onlyfans = await onlyfansRequest.profile()
    if (onlyfans) {
        const me = cloneObject(user.value)
        let { onlyfans: o } = me || {}
        if (!o || o.id !== onlyfans.id || o.name !== onlyfans.name
            || o.username !== onlyfans.username || o.avatar !== onlyfans.avatar
        ) {
            const followOF = await followofRequest.attachOnlyfans(onlyfans)
            if (followOF.id) {
                user.value.onlyfans = o = followOF
                onlyfansStatus.value = 'loggedin'
            } else if (followOF.status === 'Conflict') {
                onlyfansStatus.value = 'conflict'
                conflict_message.value = followOF.message
            } else onlyfansStatus.value = 'loggedout'
        } else onlyfansStatus.value = 'loggedin'
        if (onlyfansStatus.value === 'loggedin' && o) {
            browser.send({signal: 'CheckAppStatus'})
            number.value = {
                active: o.active,
                expired: o.expired,
                following: o.following
            }
            follow_tool.value = !!me.follow_tool
            scan_tool.value = !!me.scan_tool
            scan_intervals.value = me.scan_intervals
            scan_interval.value = me.scan_interval
            await initHome(me)
        }
    }
    loading.value = false
}

const scanAllFans = () => {
    loading.value = true
    browser.send({signal: 'StartScanFans', me: cloneObject(user.value)})
}

const forceScanFans = () => {
    loading.value = true
    browser.send({signal: 'StartForceScanFans', me: cloneObject(user.value)})
}

const cancelScanFans = () => {
    loading.value = true
    browser.send({signal: 'CancelScanFans'})
}

const followingFans = () => {
    loading.value = true
    browser.send({signal: 'StartFollowingFans'})
}

const saveChange = async () => {
    const payload = {
        follow_tool  : follow_tool.value,
        scan_tool    : scan_tool.value,
        scan_interval: scan_interval.value
    }
    loggedIn.value = (await followofRequest.saveProfile(payload)).status !== 'Unauthorized'
}

const checkOnlyfansSession = () => {
    loading.value = true
    getOnlyfansInfo()
}
</script>
