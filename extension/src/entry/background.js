import { sendMessage, getStorage, saveStorage } from '@/lib/chrome'
import {
    followofProfile, followofSaveScan, followofSaveSubs, followofSaveFollow, followofSaveLog
} from '@/lib/followof'
import {
    onlyfansAPIURL, openOnlyfans, onlyfansProfile,
    onlyfansAllCount, onlyfansFollowingCount, onlyfansSubscribers,
    onlyfansFollowFan
} from '@/lib/onlyfans'
import {
    sleep, diffMilliseconds, millisecondsUntilTomorrow, isToday, random
} from '@/lib/utils'

let appStatus = null, onlyfansLoggedIn = true, onlyfansScanning = false, onlyfansFollowing = false
let abort = null

chrome.runtime.onInstalled.addListener(({reason: r}) => {
    r === 'install' && openOnlyfans()
    chrome.declarativeNetRequest.updateDynamicRules({
        addRules: [{
            id: 1,
            condition: {
                initiatorDomains: [chrome.runtime.id],
                requestMethods: ['post'],
                resourceTypes: ['sub_frame', 'xmlhttprequest'],
            },
            action: {
                requestHeaders: [{
                    header: 'origin',
                    operation: 'set',
                    value: 'https://onlyfans.com'
                }, {
                    header: 'referer',
                    operation: 'set',
                    value: 'https://onlyfans.com/my/subscribers'
                }],
                type: 'modifyHeaders'
            }
        }],
        removeRuleIds: [1]
    })
})
chrome.runtime.onUpdateAvailable.addListener(() => chrome.runtime.reload())
chrome.webRequest.onBeforeSendHeaders.addListener(async ({requestHeaders: r, url: url}) => {
    const app_token = r.find(i => i.name.toLowerCase() === 'app-token'),
        x_bc = r.find(i => i.name.toLowerCase() === 'x-bc')
    if (app_token && x_bc) saveStorage({app_token: app_token.value, x_bc: x_bc.value})
    else console.error('Cannot find app-token or x-bc')
    url.indexOf(`${onlyfansAPIURL}/me`) != -1 && (onlyfansLoggedIn = true)
}, {urls: [`${onlyfansAPIURL}/*`]}, ["requestHeaders"])

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'CheckAppStatus':
            sendMessage({
                signal: 'AppStatus',
                status: appStatus || (await getStorage({status: null})).status,
                scanning: onlyfansScanning
            })
            break
        case 'StartScanFans':
            appStatus = 'init'
        case 'StartForceScanFans':
            scanAllFans()
            break
        case 'CancelScanFans':
            appStatus = null
            onlyfansScanning = false
            abort && abort.abort()
            const {scan} = await getStorage({scan: {}})
            scan.temp = null
            await saveStorage({scan: scan})
            sendMessage({signal: 'CanceledScanFans'})
            break
        case 'StartFollowingFans':
            appStatus = 'following'
            saveStorage({status: 'following'})
            sendMessage({signal: 'StartedFollowingFans'})
            break
    }
})

const scanAllFans = async () => {
    onlyfansScanning = true
    sendMessage({
        signal: 'StartedScanningFans'
    })
    if (appStatus == 'init') {
        appStatus = 'scanning'
        setTimeout(() => {
            if (appStatus == 'scanning') {
                appStatus = 'background-scanning'
                sendMessage({signal: 'ScanningInBackground'})
            }
        }, 60000)
    }

    const {me, scan} = await getStorage({me: {}, scan: {}})
    let subscribers = [], loggedIn = true
    try {
        abort = new AbortController()
        const [subscriptions, following] = await Promise.all([onlyfansAllCount(abort), onlyfansFollowingCount(abort)]),
            onlyfans = me.onlyfans
        try {
            onlyfans.all = subscriptions.all
            onlyfans.active = subscriptions.active
            onlyfans.expired = subscriptions.expired
            onlyfans.following = following.following
        } catch (err) {
            onlyfansLoggedIn = false
            throw err
        }

        let i, j, offset = 0, all = onlyfans.all, limit = me.fetch_limit || 10, step = limit * 10, stop = false
        let promises, subs
        if (scan.temp && scan.temp.onlyfans_id == onlyfans.id && scan.temp.offset && Array.isArray(scan.temp.fans)) {
            subscribers = [...scan.temp.fans]
            offset = Number(scan.temp.offset) || 0
        }
        for (i = offset; i <= all && !stop; i += step) {
            if (!abort) return []
            i && i < 1000 && await sleep(200)
            i >= 1000 && (step = limit) && await sleep(400)
            promises = []
            for (j = i; j < i + step && j <= all; j += limit) {
                promises.push(onlyfansSubscribers(limit, j, 'all', abort))
            }
            subs = [];
            try {
                (await Promise.all(promises)).forEach(fans => {
                    if (!fans.length) return stop = true
                    fans.forEach(fan => {
                        let canFollow = true, status = null
                        fan.listsStates && fan.listsStates.map(el => {
                            if (el.type == 'following') {
                                el.hasUser && (status = 'followed')
                                canFollow = !el.hasUser
                            }
                        })
                        !status && (status = canFollow && !!fan.canAddSubscriber && !fan.canEarn ? 'can' : 'cannot')
                        let avatar = null
                        const avatarThumbs = fan.avatarThumbs
                        for (const key in avatarThumbs) {
                            avatar = avatarThumbs[key]
                            break
                        }
                        !avatar && (avatar = fan.avatar)
                        subs.push({
                            sub_id      : fan.id,
                            name        : fan.name,
                            username    : fan.username,
                            avatar      : avatar,
                            active      : !fan.subscribedOnExpiredNow,
                            subscribe_at: fan.subscribedOnData && fan.subscribedOnData.subscribeAt && new Date(fan.subscribedOnData.subscribeAt).getTime() || null,
                            expired_at  : fan.subscribedOnData && fan.subscribedOnData.expiredAt && new Date(fan.subscribedOnData.expiredAt).getTime() || null,
                            duration    : fan.subscribedOnDuration || '1 day',
                            money_spent : fan.subscribedOnData && fan.subscribedOnData.totalSumm || 0,
                            last_seen   : fan.lastSeen && new Date(fan.lastSeen) || null,
                            status      : status == 'followed' && 'followed' || status == 'can' && 'pending' || 'skipped'
                        })
                        status == 'can' && !subscribers.find(el => el.id == fan.id) && subscribers.push({id: fan.id, active: !fan.subscribedOnExpiredNow})
                    })
                })
            } catch (err) {
                onlyfansLoggedIn = false
                throw err
            }
            if (subs.length) {
                followofSaveSubs(onlyfans.id, subs).then(res => {
                    if (res.status == 'Unauthorized') throw 'Unauthorized'
                })
            }
            scan.temp = {
                onlyfans_id    : onlyfans.id,
                offset         : i + step,
                fans           : subscribers
            }
            await saveStorage({scan: scan})
        }
        onlyfans.scanned_at = new Date().getTime()
        if ((await followofSaveScan(onlyfans)).status == 'Unauthorized') throw 'Unauthorized'

        scan.onlyfans_id = onlyfans.id
        scan.fans = subscribers
        scan.temp = null
        await saveStorage({scan: scan})

        if ((await getStorage({status: null})).status != 'following') await saveStorage({status: 'ready'})
    } catch (err) {
        console.error(err)
        if (err == 'Unauthorized') loggedIn = false
        else {
            followofSaveLog({
                type: 'error',
                log: `Scan Fans Error. Details: "${err.stack || err}"`
            })
        }
        subscribers = []
    }
    appStatus = null
    onlyfansScanning = false
    if (!loggedIn) sendMessage({signal: 'Logout'})
    else if (!onlyfansLoggedIn) sendMessage({signal: 'OnlyfansLogout'})
    else {
        try {
            sendMessage({
                signal: 'ScanCompleted',
                me    : me
            })
        } catch {}
    } 
    return subscribers
}

const autoScanFans = async () => {
    let interval = random(1800000, 3600000), me, onlyfans
    try {
        const {status} = await getStorage({status: null}),
            possible_scan = ['ready', 'following'].includes(status)
                && onlyfansLoggedIn && !onlyfansScanning
                && (me = await followofProfile()).scan_tool
                && me.onlyfans
        if (possible_scan
            && (!!(onlyfans = await onlyfansProfile()) || (onlyfansLoggedIn = false))
            && (me.onlyfans.id == onlyfans.id || (onlyfansLoggedIn = false))
        ) {
            onlyfansScanning = true
            const scan_interval = me.scan_interval || 172800000, passed_time = diffMilliseconds(me.onlyfans.scanned_at)
            if (!me.onlyfans.scanned_at || passed_time >= scan_interval) {
                await scanAllFans()
                interval = scan_interval
            } else if (me.onlyfans.scanned_at) {
                interval = scan_interval - passed_time
            }
            onlyfansScanning = false
        }
        if (!possible_scan) interval = 10000
    } catch (err) {
        console.error(err)
        onlyfansScanning && (onlyfansScanning = false)
        followofSaveLog({
            type: 'error',
            log: `Autoscan Fans Error. Details: "${err.stack || err}"`
        })
    }
    setTimeout(autoScanFans, interval)
}

const autoFollowFans = async () => {
    let interval = random(30000, 90000), me, onlyfans, hit_daily_limit
    try {
        const {status, scan, follow} = await getStorage({status: null, scan: {fans: []}, follow: {fans: []}}),
            possible_follow = status == 'following'
                && onlyfansLoggedIn && !onlyfansFollowing
                && (me = await followofProfile()).follow_tool
                && (me.follow_active_subs || me.follow_expired_subs)
                && me.onlyfans
                && ((!follow.copied_at || follow.copied_at != me.onlyfans.scanned_at)
                    && (
                        follow.onlyfans_id = scan.onlyfans_id,
                        follow.fans = [...scan.fans],
                        follow.copied_at = me.onlyfans.scanned_at,
                        await saveStorage({follow: follow})
                    )
                    || true
                )
                && follow.fans && follow.onlyfans_id == me.onlyfans.id && follow.fans.length
                && me.can_follow
                && ((me.subscription && (!me.subscription.follow_limit || me.subscription.follow_limit > me.total_followed))
                    || (!me.subscription && me.free_follow_limit > me.total_followed)
                )
        if (possible_follow
            && !(hit_daily_limit = isToday(me.onlyfans.followed_at) && me.daily_max_follow
                    && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
            )
            && (!!(onlyfans = await onlyfansProfile()) || (onlyfansLoggedIn = false))
            && (me.onlyfans.id == onlyfans.id || (onlyfansLoggedIn = false))
        ) {
            onlyfansFollowing = true
            let which = null, fan = null
            for (let i = 0; i < 2; i++) {
                if (me.follow_priority == 'expired') {
                    if (!i && me.follow_expired_subs) which = 'expired'
                    if ((i || !which) && me.follow_active_subs) which = 'active'
                } else {
                    if (!i && me.follow_active_subs) which = 'active'
                    if ((i || !which) && me.follow_expired_subs) which = 'expired'
                }
                fan = which && follow.fans.find(el => el.active == (which == 'active'))
                if (fan) break
            }
            if (fan) {
                if (await onlyfansFollowFan(fan.id)) {
                    follow.fans = follow.fans.filter(el => el.id != fan.id)
                    me.total_followed += 1
                    me.onlyfans.followed_active += (which == 'active' ? 1 : 0)
                    me.onlyfans.followed_expired += (which == 'expired' ? 1 : 0)
                    me.onlyfans.followed_at = new Date().getTime()
                    const response = (await followofSaveFollow({
                        onlyfans_id: me.onlyfans.id,
                        followed_at: me.onlyfans.followed_at,
                        ...fan
                    })).status
                    if (response == 'OK') {
                        sendMessage({signal: 'FollowedFan', me: me})
                        hit_daily_limit = me.daily_max_follow
                            && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
                        if (!hit_daily_limit) {
                            interval = random(me.follow_interval.min, me.follow_interval.max) || random(30000, 90000)
                        }
                        await saveStorage({follow: follow})
                    } else if (response == 'Unauthorized') {
                        sendMessage({signal: 'Logout'})
                    }
                } else {
                    onlyfansLoggedIn = false
                    sendMessage({signal: 'OnlyfansLogout'})
                }
            }
            onlyfansFollowing = false
        }
        if (!possible_follow) interval = 10000
        else if (hit_daily_limit) interval = millisecondsUntilTomorrow()
    } catch (err) {
        console.log(err)
        onlyfansFollowing && (onlyfansFollowing = false)
        followofSaveLog({
            type: 'error',
            log: `Autofollow Fans Error. Details: "${err.stack || err}"`
        })
    }
    setTimeout(autoFollowFans, interval)
}

autoScanFans()
autoFollowFans()