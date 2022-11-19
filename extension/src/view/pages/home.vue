<template>
    <div class="p-3">
        <spinner v-if="loading" />

        <div v-if="onlyfansStatus == 'loggedout'">
            <div class="row mb-3">
                <div class="col-9">
                    <span class="fw-bold">No Active Onlyfans Session Found</span>
                </div>
                <div class="col-3 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <p class="text-muted small mb-3">
                Please <a href="#" @click="openOnlyfansLogin">log in</a> to your onlyfans account and click "check again".
            </p>
            <p class="mb-3">
                <button class="btn btn-primary btn-sm" :disabled="!validated" @click="checkOnlyfansSession">
                    Check again
                </button>
            </p>
            <p class="text-center mb-0">
                <a href="#" class="text-muted small" @click="openTipPage">
                    Need help? <span class="text-decoration-underline">Ask us!</span>
                </a>
            </p>
        </div>
        <div v-else-if="onlyfansStatus == 'conflict'">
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
                <a href="#" class="text-muted small" @click="openTipPage">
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
                            <p>@u{{ onlyfans.username || 'username' }}</p>
                            <p class="mb-0"><a href="#" @click="openDashboard">My Dashboard</a></p>
                        </div>
                    </div>
                </div>
                <div class="col-4 text-end">
                    <button class="btn btn-light btn-sm" @click="logout">Logout</button>
                </div>
            </div>
            <div v-if="status == 'init'">
                <p class="small mb-3">Click the button to find all your expired fans</p>
                <button class="btn btn-primary btn-sm btn-rounded" :disabled="!validated" @click="scanAllFans">
                    FIND ALL EXPIRED FANS
                </button>
            </div>
            <div v-else-if="status == 'scanning'">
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
                <p class="mb-3 text-muted" v-if="status == 'background-scanning'">
                    Scanning fans is still running and can take some time to finish depending on how many fans you have,
                    however you can now start following the tool.
                </p>
                <div class="card card-info mb-3">
                    <div class="card-body">
                        <div class="mb-3" v-if="status != 'following'">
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
                                <span v-else-if="following == 'limit'">
                                    HIT DAILY ONLYFANS LIMIT
                                </span>
                                <span v-else-if="following == 'no-users'">
                                    No Users Left To Follow
                                </span>
                                <span v-else-if="following == 'reached'">
                                    Reached {{ subscription && 'Suubscription' || 'Free' }} Follow Limit.
                                    <a href="#" @click="openUpgrade">Please Upgrade</a> To Follow More.
                                </span>
                                <span v-else>
                                    Following Fans In Progress...
                                </span>
                            </p>
                        </div>
                        <p class="text-muted">
                            Fans followed today:
                            <span class="text-dark fw-bold">{{ today_followed_number }}</span>
                            <span class="ms-2 question" @click="tooltip = 'follow'">
                                <font-awesome-icon icon="circle-question" />
                            </span>
                        </p>
                        <p class="mb-0"><a href="#" @click="openDashboard">View Follow History</a></p>
                    </div>
                </div>
                <div v-if="status == 'following' && (!subscription || subscription.follow_limit)">
                    <div class="card card-danger mb-3">
                        <div class="card-body">
                            <p>{{ subscription && 'Your subscription' || 'Free Trial' }} is limited to following
                                <span class="fw-bold">{{ follow_limit }} Fans.</span>
                            </p>
                            <p class="mb-0">
                                <a href="#" @click="openUpgrade">CLICK HERE TO UPGRADE {{ !subscription && 'TO UNLIMITED FOLLOWS' || '' }}</a>
                            </p>
                        </div>
                    </div>
                </div>
                <p class="d-flex align-items-center" v-if="status != 'background-scanning'">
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
                        <select class="custom-select py-1 ms-2"
                                v-model="scan_interval" @change="saveChange">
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
                    <span class="text-dark" v-if="status == 'background-scanning' || scanning">
                        <img src="@/assets/img/spinner.svg" class="spinner" alt="scanning"> In Progress
                    </span>
                    <span v-else>{{ onlyfans.scanned_at && `on ${getUTCDate(onlyfans.scanned_at)}` || 'N/A' }}</span>
                </p>
                <p class="text-center text-muted mb-0 small">
                    The tool can only find and follow fans when chrome is open.
                </p>
                <p class="text-center mb-0">
                    <a href="#" class="text-muted small" @click="openTipPage">
                        Need help? <span class="text-decoration-underline">Ask us!</span>
                    </a>
                </p>
            </div>
            <div v-if="tooltip">
                <div class="tooltip-modal">
                    <div class="alert" v-if="tooltip == 'follow'">
                        <p>The tool will automatically follow the maximum daily amount of fans
                            allowed by onlyfans each day if chrome is open.</p>
                        <p>It will follow fans at a natural and random timing
                            so it's not possible to see that it's automated.</p>
                        <p>You can change these settings
                            on <a href="#" @click="openDashboard">your dashboard</a></p>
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
import { useRouter, useRoute } from 'vue-router'

import { getStorage, saveStorage, sendMessage } from '@/lib/chrome'
import { openFollowOF, followofProfile, followofSaveProfile, followofAttachOnlyfans } from '@/lib/followof'
import { openOnlyfans, onlyfansProfile } from '@/lib/onlyfans'
import { isToday, formattedNumber, getUTCDate } from '@/lib/utils'

const router = useRouter(), route = useRoute()

const loading = ref(true)
const loggedIn = ref(true)
const onlyfansStatus = ref('loggedout')
const conflict_message = ref('')
const status = ref('init') //init, scanning, background-scanning, ready, following
const progress = ref(0)
const onlyfans = ref({})
const number = ref({active: 0, expired: 0, following: 0})
const scanning = ref(false), following = ref('progress'), today_followed_number = ref(0)
const subscription = ref(null), follow_limit = ref(0)
const follow_tool = ref(true), scan_tool = ref(true), scan_intervals = ref({21600000: "6 hours", 172800000: "2 days"}), scan_interval = ref(172800000)
const tooltip = ref('')

const validated = computed(() => !loading.value)

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'AppStatus':
            status.value = message.status || 'init'
            scanning.value = !!message.scanning
            break
        case 'StartedScanningFans':
            if (status.value == 'init') {
                status.value = 'scanning'
                startProgress()
            }
            scanning.value = true
            loading.value = false
            break
        case 'ScanningInBackground':
            status.value == 'scanning' && (status.value = 'background-scanning')
            break
        case 'ScanCompleted':
            ['scanning', 'background-scanning'].includes(status.value) && (status.value = 'ready')
            scanning.value = false
            initHome(message.me)
            break
        case 'CanceledScanFans':
            if (['scanning', 'background-scanning'].includes(status.value)) {
                status.value = 'init', progress.value = 0
            }
            scanning.value = false
            loading.value = false
            break
        case 'StartedFollowingFans':
            status.value = 'following'
            loading.value = false
            break
        case 'FollowedFan':
            initHome(message.me)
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
    followofProfile().then(async res => {
        if (res.email) await getOnlyfansInfo()
        else loggedIn.value = false
    })
})

onMounted(async () => {
})

watchEffect(() => !loggedIn.value && router.push({name: 'login'}))

const openDashboard = () => openFollowOF()
const openTipPage = () => openFollowOF('')
const openUpgrade = () => openFollowOF('')
const openOnlyfansLogin = () => openOnlyfans()

const logout = () => {
    saveStorage({access_token: null, me: {}})
    loggedIn.value = false
}

const initHome = async me => {
    if (!(onlyfans.value = me.onlyfans)) return
    follow_limit.value = `${me.total_followed}/${me.subscription && me.subscription.follow_limit || me.free_follow_limit}`
    today_followed_number.value = isToday(me.onlyfans.followed_at)
        && me.onlyfans.followed_active + me.onlyfans.followed_expired
        || 0
    if ((me.subscription && me.subscription.follow_limit && me.total_followed >= me.subscription.follow_limit)
        || (!me.subscription && me.total_followed >= me.free_follow_limit)
    ) {
        following.value = 'reached'
    } else if (me.daily_max_follow && me.daily_max_follow <= today_followed_number.value) {
        following.value = 'limit'
    } else {
        const {scan, follow} = await getStorage({scan: {fans: []}, follow: {fans: []}})
        if ((follow.onlyfans_id == me.onlyfans.id && follow.fans.length)
            || (scan.onlyfans_id == me.onlyfans.id && scan.fans.length)
        ) {
            following.value = 'progress'
        } else {
            following.value = 'no-users'
        }
    }
}

const getOnlyfansInfo = async () => {
    const onlyfans = await onlyfansProfile()
    if (onlyfans) {
        const {me} = await getStorage({me: {}})
        if (!me.onlyfans
            || me.onlyfans.id != onlyfans.id
            || me.onlyfans.name != onlyfans.name
            || me.onlyfans.username != onlyfans.username
            || me.onlyfans.avatar != onlyfans.avatar
        ) {
            const followOF = await followofAttachOnlyfans(onlyfans)
            if (followOF.id) {
                me.onlyfans = followOF
                onlyfansStatus.value = 'loggedin'
            } else if (followOF.status == 'Conflict') {
                onlyfansStatus.value = 'conflict'
                conflict_message.value = followOF.message
            } else onlyfansStatus.value = 'loggedout'
        } else onlyfansStatus.value = 'loggedin'
        if (onlyfansStatus.value == 'loggedin') {
            if (!me.onlyfans) return
            sendMessage({signal: 'CheckAppStatus'})
            subscription.value = me.subscription
            number.value = {
                active: me.onlyfans.active,
                expired: me.onlyfans.expired,
                following: me.onlyfans.following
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
    sendMessage({signal: 'StartScanFans'})
}

const forceScanFans = () => {
    loading.value = true
    sendMessage({signal: 'StartForceScanFans'})
}

const cancelScanFans = () => {
    loading.value = true
    sendMessage({signal: 'CancelScanFans'})
}

const followingFans = () => {
    loading.value = true
    sendMessage({signal: 'StartFollowingFans'})
}

const saveChange = async () => {
    const setting = {
        follow_tool  : follow_tool.value,
        scan_tool    : scan_tool.value,
        scan_interval: scan_interval.value
    }
    loggedIn.value = (await followofSaveProfile(setting)).status != 'Unauthorized'
}

const checkOnlyfansSession = async () => {
    loading.value = true
    await getOnlyfansInfo()
}

const startProgress = async () => {
    progress.value = 0;
    let timer = setInterval(() => {
        progress.value = Math.round((progress.value + 0.15) * 100) / 100
        if (progress.value >= 100) clearInterval(timer)
    }, 100)
}
</script>