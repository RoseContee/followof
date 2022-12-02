import browser from '../service/chrome'
import followofRequest from '../service/followof'
import onlyfansRequest from '../service/onlyfans'
import { sleep, diffMilliseconds, millisecondsUntilTomorrow, isToday, random } from '@/lib/utils'

let settings = null,
    appStatus = null, followofLoggedIn = true, onlyfansLoggedIn = true,
    onlyfansScanning = false, onlyfansFollowing = false,
    abort = null

chrome.runtime.onInstalled.addListener(async ({reason: r}) => {
    settings = await followofRequest.settings()
    r === 'install' && onlyfansRequest.open()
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
chrome.management.onEnabled.addListener(() => {
    settings = followofRequest.settings()
})
chrome.runtime.onStartup.addListener(() => {
    settings = followofRequest.settings()
})
chrome.runtime.onUpdateAvailable.addListener(() => chrome.runtime.reload())
chrome.webRequest.onBeforeSendHeaders.addListener(async ({requestHeaders: r, url: url}) => {
    const app_token = r.find(i => i.name.toLowerCase() === 'app-token'),
        x_bc = r.find(i => i.name.toLowerCase() === 'x-bc')
    if (app_token && x_bc) browser.save({app_token: app_token.value, x_bc: x_bc.value})
    else console.error('Cannot find app-token or x-bc')
    url.indexOf(`${onlyfansRequest.baseAPIURL}/me`) !== -1 && (onlyfansLoggedIn = true)
}, {
    urls: [`${onlyfansRequest.baseAPIURL}/*`]
}, ["requestHeaders"])

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'CheckAppStatus':
            browser.send({
                signal: 'AppStatus',
                status: appStatus || (await browser.get({status: null})).status,
                scanning: onlyfansScanning
            })
            break
        case 'StartScanFans':
            appStatus = 'init'
        case 'StartForceScanFans':
            settings = (await browser.get({settings: null})).settings
            scanAllFans(message.me)
            break
        case 'CancelScanFans':
            appStatus = null
            onlyfansScanning = false
            abort && abort.abort()
            const { scan } = await browser.get({scan: {}})
            if ((scan || {}).temp) {
                scan.temp = null
                browser.save({scan: scan})
            }
            browser.send({signal: 'CanceledScanFans'})
            break
        case 'StartFollowingFans':
            appStatus = 'following'
            settings = (await browser.get({settings: null})).settings
            browser.save({status: 'following'})
            browser.send({signal: 'StartedFollowingFans'})
            break
        case 'LoggedIn':
            followofLoggedIn = true
            break
    }
})

const startProgress = async () => {
    let progress = 0;
    let timer = setInterval(() => {
        progress = Math.round((progress + 0.15) * 100) / 100
        browser.send({signal: 'ScanningProgress', progress: progress})
        if (progress >= 100 || !['scanning', 'background-scanning'].includes(appStatus)) {
            clearInterval(timer)
        }
    }, 100)
}

const initAppStatus = () => {
    appStatus = null
    onlyfansScanning = false
}

const scanAllFans = async me => {
    onlyfansScanning = true
    browser.send({signal: 'StartedScanningFans'})
    startProgress()
    if (appStatus === 'init') {
        appStatus = 'scanning'
        setTimeout(() => {
            if (appStatus === 'scanning') {
                appStatus = 'background-scanning'
                browser.send({signal: 'ScanningInBackground'})
            }
        }, 60000)
    }

    let subscribers = []
    try {
        const onlyfans = me.onlyfans
        abort = new AbortController()
        try {
            const [balances, subscriptions, following] = await Promise.all([
                onlyfansRequest.balances(abort),
                onlyfansRequest.subsCount(abort),
                onlyfansRequest.followingCount(abort)
            ])
            if ([balances, subscriptions, following].includes('AbortError')) throw 'AbortError'
            onlyfans.pending_balance = balances.pending_balance
            onlyfans.all = subscriptions.all
            onlyfans.active = subscriptions.active
            onlyfans.expired = subscriptions.expired
            onlyfans.following = following.following
        } catch (error) {
            error !== 'AbortError' && (onlyfansLoggedIn = false)
            throw error
        }

        let i, j, offset = 0, all = onlyfans.all,
            limit = (settings || (settings = followofRequest.settings())).fetch_limit || 10,
            step = limit * 10, stop = false
        const { scan } = await browser.get({scan: {}})
        try {
            if (scan.temp && scan.temp.onlyfans_id === onlyfans.id
                && scan.temp.offset && Array.isArray(scan.temp.fans)
            ) {
                subscribers = [...scan.temp.fans]
                offset = Number(scan.temp.offset) || 0
            }
        } catch {}
        let promises, subs
        for (i = offset; i <= all && !stop; i += step) {
            if (abort.signal.aborted) throw 'AbortError'
            i && i < 1000 && await sleep(200)
            i >= 1000 && (step = limit) && await sleep(400)
            promises = []
            for (j = i; j < i + step && j <= all; j += limit) {
                promises.push(onlyfansRequest.subscribers(limit, j, 'all', abort))
            }
            subs = [];
            try {
                (await Promise.all(promises)).forEach(fans => {
                    if (fans === 'AbortError') throw 'AbortError'
                    if (!fans.length) return stop = true
                    fans.forEach(fan => {
                        let canFollow = true, status = null
                        fan.listsStates.map(el => {
                            if (el.type === 'following') {
                                el.hasUser && (status = 'followed')
                                canFollow = !el.hasUser
                            }
                        })
                        !status && (status = canFollow && fan.canAddSubscriber && !fan.canEarn ? 'can' : 'cannot')
                        subs.push({
                            sub_id      : fan.id,
                            name        : fan.name,
                            username    : fan.username,
                            avatar      : fan.avatarThumbs && Object.values(fan.avatarThumbs)[0] || fan.avatar,
                            active      : !fan.subscribedOnExpiredNow,
                            subscribe_at: fan.subscribedOnData.subscribeAt && new Date(fan.subscribedOnData.subscribeAt).getTime() || null,
                            expired_at  : fan.subscribedOnData.expiredAt && new Date(fan.subscribedOnData.expiredAt).getTime() || null,
                            duration    : fan.subscribedOnDuration || '1 day',
                            money_spent : fan.subscribedOnData.totalSumm || 0,
                            last_seen   : fan.lastSeen && new Date(fan.lastSeen).getTime() || null,
                            status      : status === 'followed' ? 'followed' : status === 'can' && 'pending' || 'skipped'
                        })
                        status === 'can' && !subscribers.find(el => el.id === fan.id)
                            && subscribers.push({id: fan.id, active: !fan.subscribedOnExpiredNow})
                    })
                })
            } catch (error) {
                error !== 'AbortError' && (onlyfansLoggedIn = false)
                throw error
            }
            if (subs.length && (followofRequest.saveSubs(onlyfans.id, subs)).status === 'Unauthorized') {
                throw 'Unauthorized'
            }
            scan.temp = {
                onlyfans_id: onlyfans.id,
                offset     : i + step,
                fans       : subscribers,
            }
            browser.save({scan: scan})
        }
        onlyfans.scanned_at = new Date().getTime()
        if ((await followofRequest.saveScan(onlyfans)).status === 'Unauthorized') {
            throw 'Unauthorized'
        }

        scan.onlyfans_id = onlyfans.id
        scan.fans = subscribers
        scan.temp = null
        browser.save({scan: scan})
        if ((await browser.get({status: null})).status !== 'following') {
            browser.save({status: 'ready'})
        }
    } catch (error) {
        console.error(error)
        if (error === 'AbortError') {
            initAppStatus()
            return []
        }
        if (error === 'Unauthorized') followofLoggedIn = false
        else {
            followofRequest.log({
                type: 'error',
                log: `Scan Fans Error. Details: "${error.stack || error}"`
            })
        }
        subscribers = []
    }
    initAppStatus()
    if (!followofLoggedIn) browser.send({signal: 'Logout'})
    else if (!onlyfansLoggedIn) browser.send({signal: 'OnlyfansLogout'})
    else browser.send({signal: 'ScanCompleted', me: me})
    return subscribers
}

const autoScanFans = async () => {
    let interval = random(1800000, 3600000), me, onlyfans
    try {
        const { status } = await browser.get({status: null}),
            possible_scan = followofLoggedIn && onlyfansLoggedIn && !onlyfansScanning
                && ['ready', 'following'].includes(status)
                && ((me = await followofRequest.profile()).email || (followofLoggedIn = false))
                && me.scan_tool && me.onlyfans
        if (possible_scan
            && (((onlyfans = await onlyfansRequest.profile()) && me.onlyfans.id === onlyfans.id)
                || (onlyfansLoggedIn = false)
            )
        ) {
            onlyfansScanning = true
            const scan_interval = me.scan_interval || 172800000, passed_time = diffMilliseconds(me.onlyfans.scanned_at)
            if (!me.onlyfans.scanned_at || passed_time >= scan_interval) {
                await scanAllFans(me)
                interval = scan_interval
            } else if (me.onlyfans.scanned_at) {
                interval = scan_interval - passed_time
            }
            onlyfansScanning = false
        }
        !possible_scan && (interval = 10000)
    } catch (err) {
        console.error(err)
        onlyfansScanning && (onlyfansScanning = false)
        followofRequest.log({
            type: 'error',
            log: `Autoscan Fans Error. Details: "${err.stack || err}"`
        })
    }
    setTimeout(autoScanFans, interval)
}

const autoFollowFans = async () => {
    let interval = random(30000, 90000), me, onlyfans, hit_daily_limit
    try {
        const {status, scan, follow} = await browser.get({status: null, scan: {fans: []}, follow: {fans: []}}),
            possible_follow = followofLoggedIn && onlyfansLoggedIn && !onlyfansFollowing
                && status === 'following'
                && ((me = await followofRequest.profile()).email || (followofLoggedIn = false))
                && me.follow_tool && (me.follow_active_subs || me.follow_expired_subs) && me.onlyfans
                && (!me.follow_limit || me.follow_limit > me.total_followed)
                && ((!follow.copied_at || follow.copied_at !== me.onlyfans.scanned_at)
                    && (
                        follow.onlyfans_id = scan.onlyfans_id,
                        follow.fans = [...scan.fans],
                        follow.copied_at = me.onlyfans.scanned_at,
                        browser.save({follow: follow})
                    )
                    || true
                )
                && follow.onlyfans_id === me.onlyfans.id && follow.fans && follow.fans.length
        if (possible_follow
            && !(hit_daily_limit = isToday(me.onlyfans.followed_at) && me.daily_max_follow
                    && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
            )
            && (((onlyfans = await onlyfansRequest.profile()) && me.onlyfans.id === onlyfans.id)
                || (onlyfansLoggedIn = false)
            )
        ) {
            onlyfansFollowing = true
            let which = null, fan = null
            for (let i = 0; i < 2; i++) {
                if (me.follow_priority === 'expired') {
                    if (!i && me.follow_expired_subs) which = 'expired'
                    if ((i || !which) && me.follow_active_subs) which = 'active'
                } else {
                    if (!i && me.follow_active_subs) which = 'active'
                    if ((i || !which) && me.follow_expired_subs) which = 'expired'
                }
                fan = which && follow.fans.find(el => el.active === (which == 'active'))
                if (fan) break
            }
            if (fan) {
                if (await onlyfansRequest.followFan(fan.id)) {
                    follow.fans = follow.fans.filter(el => el.id != fan.id)
                    me.total_followed += 1
                    me.onlyfans.followed_active += (which == 'active' ? 1 : 0)
                    me.onlyfans.followed_expired += (which == 'expired' ? 1 : 0)
                    me.onlyfans.followed_at = new Date().getTime()
                    const response = (await followofRequest.saveFollow({
                        onlyfans_id: me.onlyfans.id,
                        followed_at: me.onlyfans.followed_at,
                        ...fan
                    })).status
                    if (response === 'OK') {
                        browser.send({signal: 'FollowedFan', me: me})
                        hit_daily_limit = me.daily_max_follow
                            && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
                        if (!hit_daily_limit) {
                            const follow_min_interval = (settings || (settings = followofRequest.settings())).follow_min_interval || 30000,
                                follow_max_interval = (settings || (settings = followofRequest.settings())).follow_max_interval || 90000
                            interval = random(follow_min_interval, follow_max_interval)
                        }
                        browser.save({follow: follow})
                    } else if (response === 'Unauthorized') {
                        browser.send({signal: 'Logout'})
                    }
                } else {
                    onlyfansLoggedIn = false
                    browser.send({signal: 'OnlyfansLogout'})
                }
            }
            onlyfansFollowing = false
        }
        if (!possible_follow) interval = 10000
        else if (hit_daily_limit) interval = millisecondsUntilTomorrow()
    } catch (err) {
        console.log(err)
        onlyfansFollowing && (onlyfansFollowing = false)
        followofRequest.log({
            type: 'error',
            log: `Autofollow Fans Error. Details: "${err.stack || err}"`
        })
    }
    setTimeout(autoFollowFans, interval)
}

autoScanFans()
autoFollowFans()
