<template>
    <div class="p-3">
        <div v-if="onlyfansStatus === 'checking'">
            <p class="text-muted small my-4">
                Checking your onlyfans account. Please wait a moment...
            </p>
        </div>
        <div v-else-if="onlyfansStatus !== 'loggedin'">
            <div class="row mb-3">
                <div class="col-9">
                    <span class="fw-bold">
                        {{ onlyfansStatus === 'loggedout'
                            && 'No Active Onlyfans Session Found'
                            || 'You cannot register onlyfans account' }}
                    </span>
                </div>
                <div class="col-3 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <p class="text-muted small mb-3" v-if="onlyfansStatus === 'loggedout'">
                Please <a class="link" @click="openOnlyfansLogin">log in</a> to your onlyfans account and click "check again".
            </p>
            <p class="text-muted small mb-3" v-html="conflict_message" v-else />
            <p class="mb-3">
                <button class="btn btn-primary btn-sm"
                        :disabled="!validated" @click="checkOnlyfansSession">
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
                <button class="btn btn-primary btn-sm btn-rounded"
                        :disabled="!validated" @click="scanAllFans">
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
                            <button class="btn btn-primary btn-rounded btn-sm" :disabled="!validated" @click="stopScanFans">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
                <p class="small mt-2 mb-0 text-danger fw-bold">
                    Please do not shut chrome until scanning has finished!
                </p>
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
                <div class="alert alert-success small" v-if="status === 'background-scanning'">
                    Scanning fans is still running and can take some time to finish depending on how many
                    fans you have, however you can start following fans now.
                </div>
                <div class="card card-info mb-3">
                    <div class="card-body">
                        <div class="mb-3" v-if="status !== 'following'">
                            <button class="btn btn-primary btn-sm"
                                    :disabled="!validated" @click="followingFans">
                                START FOLLOWING FANS
                            </button>
                        </div>
                        <div v-else>
                            <p class="follow-tool-switch">
                                Follow tool:
                                <span class="form-switch ms-1">
                                    <input type="checkbox" id="follow-tool" class="form-check-input"
                                        :checked="follow_tool" @change="saveChange">
                                </span>
                                <span :class="['fw-bold ms-2', {'text-danger': !follow_tool }]">
                                    {{ follow_tool ? 'Active' : 'Inactive'}}
                                </span>
                            </p>
                            <p class="fw-bold fst-italic">
                                <span v-if="!follow_tool">
                                    Following Fans has stopped
                                </span>
                                <span v-else-if="hit_onlyfans_daily_limit">
                                    Following fans has stopped due to hitting the OF daily follow limit.
                                    The tool will automatically start again when the limit resets.
                                </span>
                                <span v-else-if="following_status === 'limit'">
                                    Hit Daily Max Limit
                                </span>
                                <span v-else-if="following_status === 'no-users'">
                                    No more fans to follow - Please run the scan again to find new fans
                                </span>
                                <span v-else-if="following_status === 'no-active-users'">
                                    No more active fans to follow - Please run the scan again to find new fans
                                </span>
                                <span v-else-if="following_status === 'no-expired-users'">
                                    No more expired fans to follow - Please run the scan again to find new fans
                                </span>
                                <!--<span v-else-if="following_status === 'reached'">
                                    Reached Free Follow Limit.
                                    <a class="link" @click="openUpgrade">Please Upgrade</a> To Follow More.
                                </span>-->
                                <span v-else>
                                    Following Fans In Progress...
                                    <span v-if="next_follow_time">(Next follow in {{ next_follow_time }}s)</span>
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
                <div v-if="status === 'following' && (!subscription || subscription.trial_end)">
                    <div class="card card-danger mb-3">
                        <div class="card-body">
                            <!--<p>
                                Free Trial is limited to following
                                <span class="fw-bold">{{ follow_limit }} Fans.</span>
                            </p>-->
                            <p v-if="(subscription || {}).trial_end">
                                <span v-if="trial_end">
                                    Unlimited Free Trial Remaining:
                                    <span class="fw-bold">{{ countdown(trial_end) }}</span>
                                </span>
                                <span v-else>
                                    Unlimited Free Trial has expired.
                                </span>
                            </p>
                            <p v-else-if="trial_start">
                                Unlimited Free Trial has expired.
                            </p>
                            <p class="mb-0">
                                <a class="link" @click="openUpgrade">
                                    CLICK HERE TO UPGRADE TO UNLIMITED FOLLOWS
                                </a>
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
                        <input type="checkbox" id="scan-tool" class="form-check-input"
                            :checked="scan_tool" @change="saveChange"/>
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
                </p>
                <div class="text-muted mb-4">
                    Last scan
                    <span class="text-dark" v-if="status === 'background-scanning' || scanning">
                        <img src="@/assets/img/spinner.svg" class="spinner" alt="scanning"> In Progress
                        <button class="btn btn-danger btn-rounded btn-sm ms-3"
                                :disabled="!validated" @click="tooltip = 'stop-scan'">
                            Stop Scan
                        </button>
                    </span>
                    <span v-else>{{ `on ${formattedDateTime(scanned_at)}` || 'N/A' }}</span>
                    <p class="text-muted small mt-2" v-if="status === 'background-scanning' || scanning">
                        Estimated Full Scan time left:
                        <span class="text-dark fw-bold">{{ estimatedTime(estimated) }}</span>
                    </p>
                </div>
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
                    <div class="alert" v-else-if="tooltip === 'scan'">
                        <p>The scan delay will start after your current scan finishes.</p>
                        <p>To find new fans, we need to scan ALL of your followers each time we run a scan.</p>
                        <p>If you have many followers, recommend scanning less frequently,
                            once a week is often more than enough to give you enough fans
                            to follow due to OF daily follow limits</p>
                        <div class="text-center mt-3">
                            <span class="text-muted cursor-pointer" @click="tooltip = ''">Close</span>
                        </div>
                    </div>
                    <div class="alert" v-else>
                        <p>Every scan needs to start from the beginning each time it is run.
                            If you stop this scan, the next scan will start from the beginning again.</p>
                        <p>Stopping a scan will stop looking for new fans but will store the fans found already.</p>
                        <p>If the scan is taking a long time you can leave this page.
                            As long as chrome is open and you have an active logged in session on onlyfans the scan can run.</p>
                        <p>Do you want to stop the current scan?</p>

                        <div class="d-flex justify-content-between">
                            <button class="btn btn-danger" @click="stopScanFans">Yes</button>
                            <button class="btn btn-light" @click="tooltip = ''">No</button>
                        </div>
                    </div>
                </div>
                <div class="loading" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onBeforeMount, onMounted, watchEffect } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import browser from '@/service/chrome'
import followofRequest from '@/service/followof'
import onlyfansRequest from '@/service/onlyfans'
import {
    formattedNumber, formattedDateTime, estimatedTime, countdown
} from '@/lib/utils'

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'AppStatus':
            status.value = message.status || 'init'
            scanning.value = message.scanning
            hit_onlyfans_daily_limit.value = !!message.hit_limit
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
        case 'ScanEstimated':
            estimated.value = message.estimated
            break
        case 'ScanningNumbers':
            ['scanning', 'background-scanning'].includes(status.value) && (number.value = message.number)
            break
        case 'ScanCompleted':
            ['scanning', 'background-scanning'].includes(status.value) && (status.value = 'ready')
            scanning.value = false
            message.number && (number.value = message.number, scanned_at.value = message.scanned_at)
            break
        case 'StoppedScanFans':
            if (['scanning', 'background-scanning'].includes(status.value)) {
                status.value = 'init'
                progress.value = 0
            }
            scanning.value = false
            loading.value = false
            tooltip.value = ''
            break
        case 'StartedFollowingFans':
            status.value = 'following'
            loading.value = false
            break
        case 'FollowedFan':
            number.value = message.number
            if (user.value) {
                updateFollowStatus(message.total_followed, today_followed.value = message.today_followed)
            }
            break
        case 'NoUsersToFollow':
            following_status.value = 'no-users'
            if (message.active && !message.expired) following_status.value = 'no-active-users'
            else if (!message.active && message.expired) following_status.value = 'no-expired-users'
            break
        case 'HitOnlyfansLimit':
            hit_onlyfans_daily_limit.value = true
            break
        case 'Logout':
            logout()
            break
        case 'OnlyfansLogout':
            onlyfansStatus.value = 'loggedout'
            loading.value = false
            break
        case 'NextFollowTime':
            next_follow_time.value = message.time
            break
    }
})

const store = useStore()
const router = useRouter()

const user = computed(() => store.getters.user)
const onlyfans = computed(() => store.getters.setting('onlyfans') || {})
const onlyfansAccount = computed(() => store.getters.onlyfans)
const loading = ref(false), onlyfansStatus = ref('checking')
const conflict_message = ref('')
const status = ref('init') //init, scanning, background-scanning, ready, following
const progress = ref(0)
const number = ref({active: 0, expired: 0, following: 0})
const scanning = ref(false), following_status = ref('progress'), today_followed = ref(0)
const next_follow_time = ref(0), hit_onlyfans_daily_limit = ref(false)
const subscription = computed(() => store.getters.setting('subscription'))
const trial_start = computed(() => (store.getters.user || {}).trial_start), trial_end = ref(0)
//const follow_limit = ref(0)
const follow_tool = ref(true), scan_tool = ref(true)
const scan_intervals = ref({21600000: "6 hours", 172800000: "2 days"}), scan_interval = ref(172800000)
const scanned_at = ref('')
const estimated = ref('-')
const tooltip = ref('')
const validated = computed(() => !loading.value)

watchEffect(async () => {
    if (!user.value || !onlyfansAccount.value) return
    if (!onlyfansAccount.value.id) return onlyfansStatus.value = 'loggedout'
    const o = user.value.onlyfans
    if (!o || o.id !== onlyfansAccount.value.id
        || o.name !== onlyfansAccount.value.name
        || o.username !== onlyfansAccount.value.username
        || o.avatar !== onlyfansAccount.value.avatar
        || o.performerTop !== onlyfansAccount.value.performerTop
        || o.subscribePrice !== onlyfansAccount.value.subscribePrice
    ) {
        const followOF = await followofRequest.attachOnlyfans(onlyfansAccount.value)
        if (followOF.status === 'Unauthorized') {
            logout()
        } else if (followOF.id) {
            store.dispatch('updateProfile', {
                onlyfans: followOF
            })
            onlyfansStatus.value = 'loggedin'
        } else if (followOF.status === 'Conflict') {
            onlyfansStatus.value = 'conflict'
            conflict_message.value = followOF.message
        } else onlyfansStatus.value = 'loggedout'
    } else onlyfansStatus.value = 'loggedin'
})

watchEffect(() => {
    if (!user.value) return
    follow_tool.value = !!user.value.follow_tool
    scan_tool.value = !!user.value.scan_tool
    scan_intervals.value = user.value.scan_intervals
    scan_interval.value = user.value.scan_interval
    if (!user.value.onlyfans) return
    const onlyfans = user.value.onlyfans
    number.value = {
        active: onlyfans.active,
        expired: onlyfans.expired,
        following: onlyfans.following
    }
    scanned_at.value = onlyfans.scanned_at
    const today_followed_number = onlyfans.followed_active + onlyfans.followed_expired
    today_followed.value = today_followed_number
    updateFollowStatus(onlyfans.total_followed, today_followed_number)
})

const updateFollowStatus = async (total_followed, today_followed) => {
    /*follow_limit.value = `${total_followed}/${user.value.follow_limit}`
    if (user.value.follow_limit && total_followed >= user.value.follow_limit) {
        following_status.value = 'reached'*/
    if (user.value.daily_max_follow && user.value.daily_max_follow <= today_followed) {
        following_status.value = 'limit'
    } else {
        const {scan, follow} = await browser.get({scan: {fans: []}, follow: {fans: []}}),
            active = user.value.follow_active_subs, expired = user.value.follow_expired_subs
        if ((
                follow.onlyfans_id === user.value.onlyfans.id && follow.fans.length
                && follow.fans.find(el => (active && el.active) || (expired && !el.active))
            )
            || (
                scan.onlyfans_id === user.value.onlyfans.id
                && (!follow.copied_at || follow.copied_at !== user.value.onlyfans.scanned_at)
                && scan.fans.length
                && scan.fans.find(el => (active && el.active) || (expired && !el.active))
            )
        ) {
            following_status.value = 'progress'
        } else {
            following_status.value = 'no-users'
            if (active && !expired) following_status.value = 'no-active-users'
            else if (!active && expired) following_status.value = 'no-expired-users'
        }
    }
}

const startCountdown = time => {
    if ((trial_end.value = time)) {
        setTimeout(() => startCountdown(time - 1), 1000)
    }
}
watchEffect(() => {
    if (((store.getters.user || {}).subscription || {}).trial_end) {
        startCountdown(((store.getters.user || {}).subscription || {}).trial_end)
    }
})

onBeforeMount(async () => {
})

onMounted(async () => {
    browser.send({signal: 'CheckAppStatus'})
})

const openDashboard = () => followofRequest.open()
const openTipPage = () => followofRequest.open('/faq')
const openUpgrade = () => followofRequest.open('/upgrade')
const openOnlyfansLogin = () => onlyfansRequest.open()

const logout = async () => {
    browser.remove(['access_token', 'web_token'])
    store.dispatch('removeProfile')
    router.push({name: 'login'})
}

const scanAllFans = () => {
    loading.value = true
    browser.send({signal: 'StartScanFans', me: user.value})
}

const forceScanFans = () => {
    loading.value = true
    browser.send({signal: 'StartForceScanFans', me: user.value})
}

const stopScanFans = () => {
    loading.value = true
    browser.send({signal: 'StopScanFans'})
}

const followingFans = () => {
    loading.value = true
    browser.send({signal: 'StartFollowingFans'})
}

const saveChange = async () => {
    follow_tool.value = document.getElementById('follow-tool').checked
    scan_tool.value = document.getElementById('scan-tool').checked
    const payload = {
        follow_tool  : follow_tool.value,
        scan_tool    : scan_tool.value,
        scan_interval: scan_interval.value
    };
    (await followofRequest.saveProfile(payload)).status === 'Unauthorized' && logout()
    const tabs = await browser.tabs({url: `${followofRequest.baseURL}/*`})
    tabs.filter(tab => {
        browser.sendTab(tab.id, {
            signal: 'ChangeSettings',
            settings: payload
        })
    })
}

const checkOnlyfansSession = () => {
    onlyfansStatus.value = 'checking'
    store.dispatch('onlyfans')
}
</script>
