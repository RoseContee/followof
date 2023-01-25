import browser from '../service/chrome'
import followofRequest from '../service/followof'
import onlyfansRequest from '../service/onlyfans'
import { sleep, diffMilliseconds, millisecondsUntilTomorrow, isToday, random } from '@/lib/utils'

let appStatus = null, followofLoggedIn = true, onlyfansLoggedIn = true,
    onlyfansScanning = false, onlyfansFollowing = false,
    abort = null,
    next_follow_time = 0, hit_onlyfans_daily_limit = false

chrome.runtime.onInstalled.addListener(async ({reason: r}) => {
    if (r === 'install') {
        followofRequest.open(`/install-guide`)
        reloadDashboard()
    }
    chrome.declarativeNetRequest.updateDynamicRules({
        addRules: [{
            id: 1,
            condition: {
                initiatorDomains: [chrome.runtime.id],
                requestMethods: ['post', 'delete'],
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
chrome.webRequest.onBeforeSendHeaders.addListener(async ({requestHeaders: r, url: url}) => {
    const app_token = r.find(i => i.name.toLowerCase() === 'app-token'),
        x_bc = r.find(i => i.name.toLowerCase() === 'x-bc')
    if (app_token && x_bc) browser.save({app_token: app_token.value, x_bc: x_bc.value})
    else console.error('Cannot find app-token or x-bc')
    url.indexOf(`${onlyfansRequest.baseAPIURL}/users/me`) !== -1 && (onlyfansLoggedIn = true)
}, {
    urls: [`${onlyfansRequest.baseAPIURL}/*` ]
}, ["requestHeaders"])

chrome.tabs.onUpdated.addListener((tabId, {url}) => {
    if (url && url.indexOf('https://onlyfans.com/my/chats/chat/') === 0) browser.sendTab(tabId, {signal: 'InjectChat'})
})

chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    switch (message.signal) {
        case 'CheckAppStatus':
            browser.send({
                signal: 'AppStatus',
                status: appStatus || (await browser.get({status: null})).status,
                scanning: onlyfansScanning,
                hit_limit: hit_onlyfans_daily_limit
            })
            break
        case 'StartScanFans':
            appStatus = 'init'
        case 'StartForceScanFans':
            scanAllFans(message.me)
            break
        case 'StopScanFans':
            appStatus = null
            onlyfansScanning = false
            abort && abort.abort()
            const { scan } = await browser.get({scan: {}})
            if ((scan || {}).temp) {
                scan.temp = null
                browser.save({scan: scan})
            }
            browser.send({signal: 'StoppedScanFans'})
            break
        case 'StartFollowingFans':
            appStatus = 'following'
            browser.save({status: 'following'})
            browser.send({signal: 'StartedFollowingFans'})
            break
        case 'LoggedIn':
            followofLoggedIn = true
            break
        case 'UnfollowRequest':
            if (sender.tab) {
                const onlyfans = await onlyfansRequest.profile()
                let reasons = []
                if (onlyfans.id == message.onlyfans) {
                    reasons = await onlyfansRequest.reasons()
                    if (!Array.isArray(reasons)) reasons = []
                }
                browser.sendTab(sender.tab.id, {
                    signal: 'UnfollowReasons',
                    onlyfans: onlyfans.id == message.onlyfans && onlyfans.id,
                    fan_id: message.fan_id,
                    reasons: reasons,
                })
            }
            break
        case 'UnfollowFan':
            if (sender.tab) {
                onlyfansRequest.unfollowFan(message.fan_id, message.reason).then(() => {
                    followofRequest.updateFollowStatus(message.onlyfans, message.fan_id, 'pending').then(data => {
                        browser.sendTab(sender.tab.id, {
                            signal: 'UnfollowedFan',
                            fan_id: message.fan_id,
                            status: data.fan_status
                        })
                    })
                })
            }
            break
    }
})

const reloadDashboard = async () => {
    const tabs = await browser.tabs({url: `${followofRequest.baseURL}/dashboard`})
    tabs.filter(tab => browser.reload(tab.id))
}

const updateWebNumbers = async payload => {
    const tabs = await browser.tabs({url: `${followofRequest.baseURL}/*`})
    tabs.filter(tab => {
        browser.sendTab(tab.id, {
            signal: 'UpdateNumbers',
            payload: payload,
        })
    })
}

const startProgress = () => {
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
        reloadDashboard()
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
        let i, j, offset = 0, all, limit = me.fetch_limit || 10, step = limit * 10, stop = false
        let scanned_active = 0, scanned_expired = 0, scanned_following = 0
        const { scan } = await browser.get({scan: {}})

        abort = new AbortController()
        const [balances, payout_stats, subscriptions, following] = await Promise.all([
            onlyfansRequest.balances(abort),
            onlyfansRequest.payoutStats(abort),
            onlyfansRequest.subsCount(abort),
            onlyfansRequest.followingCount(limit, abort),
        ])
        let status
        if ([balances, payout_stats, subscriptions, following].includes(status = 'AbortError')
            || [balances, payout_stats, subscriptions, following].includes(status = 'NetworkError')
        ) {
            throw status
        }
        try {
            onlyfans.lifetime_balance = balances.lifetime.value
            onlyfans.pending_balance = balances.pending.value
            onlyfans.payout_stats = JSON.stringify(payout_stats)
            onlyfans.all = subscriptions.subscribers.all
            onlyfans.active = subscriptions.subscribers.active
            onlyfans.expired = subscriptions.subscribers.expired
            onlyfans.following = following.following.value
        } catch {
            throw 'OnlyfansLogout'
        }
        try {
            if (scan.temp && scan.temp.onlyfans_id === onlyfans.id
                && scan.temp.offset && Array.isArray(scan.temp.fans)
            ) {
                subscribers = [...scan.temp.fans]
                offset = Number(scan.temp.offset) || 0
            }
        } catch {}
        all = onlyfans.all
        let promises, subs, result, allThousands = Math.min(1000, all)
        for (i = offset; i <= all && !stop; i += step) {
            if (abort.signal.aborted) throw 'AbortError'
            let estimated = 0, rest
            if (i < allThousands) {
                estimated = (allThousands - i) / step * 200
                rest = all - allThousands
            } else {
                rest = all - i
            }
            estimated += rest / limit * 400
            browser.send({
                signal: 'ScanEstimated',
                estimated: Math.ceil(estimated)
            })
            i && i < 1000 && await sleep(200)
            i >= 1000 && (step = limit) && await sleep(400)
            promises = []
            for (j = i; j < i + step && j <= all; j += limit) {
                promises.push(onlyfansRequest.subscribers(limit, j, 'all', abort))
            }
            subs = [];
            (await Promise.all(promises)).forEach(fans => {
                if (['AbortError', 'NetworkError'].includes(fans)) throw fans
                if (!fans.length) return stop = true
                try {
                    fans.forEach(fan => {
                        let canFollow = true, status = null
                        fan.listsStates.map(el => {
                            if (el.type === 'following') {
                                el.hasUser && (status = 'followed') && (scanned_following++)
                                canFollow = !el.hasUser
                            }
                        })
                        fan.subscribedOnExpiredNow ? scanned_expired++ : scanned_active++
                        !status && (status = canFollow && fan.canAddSubscriber && !fan.subscribePrice ? 'can' : 'cannot')
                        if (!fan.id || !fan.name || !fan.username) return
                        const subscribe_at = fan.subscribedOnData && fan.subscribedOnData.subscribeAt && new Date(fan.subscribedOnData.subscribeAt).getTime() || null,
                            totalSumm = fan.subscribedOnData && fan.subscribedOnData.totalSumm || 0,
                            last_seen = fan.lastSeen && new Date(fan.lastSeen).getTime() || null
                        subs.push({
                            sub_id          : fan.id,
                            name            : fan.name,
                            username        : fan.username,
                            displayName     : fan.displayName,
                            avatar          : fan.avatarThumbs && Object.values(fan.avatarThumbs)[0] || fan.avatar,
                            active          : !fan.subscribedOnExpiredNow,
                            rebill          : fan.subscribedOnData && !!fan.subscribedOnData.renewedAt ? 'On' : (fan.subscribedOnDuration ? (onlyfans.subscribePrice ? 'Off' : 'On') : '-'),
                            subscribe_at    : subscribe_at,
                            expired_at      : fan.subscribedOnData && fan.subscribedOnData.expiredAt && new Date(fan.subscribedOnData.expiredAt).getTime() || null,
                            duration        : fan.subscribedOnDuration || '1 day',
                            totalSumm       : totalSumm,
                            subscribesSumm  : fan.subscribedOnData && fan.subscribedOnData.subscribesSumm || 0,
                            postsSumm       : fan.subscribedOnData && fan.subscribedOnData.postsSumm || 0,
                            messagesSumm    : fan.subscribedOnData && fan.subscribedOnData.messagesSumm || 0,
                            streamsSumm     : fan.subscribedOnData && fan.subscribedOnData.streamsSumm || 0,
                            tipsSumm        : fan.subscribedOnData && fan.subscribedOnData.tipsSumm || 0,
                            last_seen       : last_seen,
                            status          : status === 'followed' ? 'followed' : status === 'can' && 'pending' || 'skipped'
                        })
                        if (status === 'can' && !subscribers.find(el => el.id === fan.id)) {
                            subscribers.push({
                                id: fan.id,
                                active: !fan.subscribedOnExpiredNow,
                                subscribe_at: subscribe_at,
                                totalSumm: totalSumm,
                                last_seen: last_seen
                            })
                        }
                    })
                } catch {
                    throw 'OnlyfansLogout'
                }
            })
            if (['scanning', 'background-scanning'].includes(appStatus)) {
                const number = {
                    active: scanned_active,
                    expired: scanned_expired,
                    following: scanned_following
                }
                browser.send({
                    signal: 'ScanningNumbers',
                    number: number
                })
                updateWebNumbers({
                    number: number
                })
            }
            if (subs.length
                && (result = await followofRequest.saveSubs(onlyfans.id, subs))
                && ['Unauthorized', 'NetworkError'].includes(result.status)
            ) {
                throw result.status
            }
            scan.temp = {
                onlyfans_id: onlyfans.id,
                offset     : i + step,
                fans       : subscribers,
            }
            browser.save({scan: scan})
        }
        onlyfans.scanned_at = new Date().getTime()
        if ((result = await followofRequest.saveScan(onlyfans))
            && ['Unauthorized', 'NetworkError'].includes(result.status)
        ) {
            throw result.status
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
        initAppStatus()
        if (['AbortError', 'NetworkError', 'Unauthorized', 'OnlyfansLogout'].includes(error)) {
            if (error === 'Unauthorized') {
                followofLoggedIn = false
                browser.send({signal: 'Logout'})
            } else if (error === 'OnlyfansLogout') {
                onlyfansLoggedIn = false
                browser.send({signal: 'OnlyfansLogout'})
            }
            return error
        } else {
            if (['scanning', 'background-scanning'].includes(appStatus)) {
                browser.send({
                    signal: 'AppStatus',
                    status: 'init',
                    scanning: false,
                })
            } else {
                browser.send({signal: 'ScanCompleted'})
            }
            followofRequest.log({
                type: 'error',
                log: `Scan Fans Error. Details: "${error.stack || error}"`
            })
            return false
        }
    }
    initAppStatus()
    browser.send({
        signal: 'ScanCompleted',
        number: {
            active: me.onlyfans.active,
            expired: me.onlyfans.expired,
            following: me.onlyfans.following,
        },
        scanned_at: me.onlyfans.scanned_at
    })
    reloadDashboard()
    return true
}

const autoScanFans = async () => {
    let interval = random(1800000, 3600000), me, onlyfans
    try {
        const { status } = await browser.get({status: null}),
            possible_scan = followofLoggedIn && onlyfansLoggedIn && !onlyfansScanning
                && ['ready', 'following'].includes(status)
                && (me = await followofRequest.profile())
                && (me.email || (me.status === 'Unauthorized' && (followofLoggedIn = false)))
                && me.scan_tool && me.onlyfans
        if (possible_scan
            && (((onlyfans = await onlyfansRequest.profile()).id && me.onlyfans.id === onlyfans.id)
                || (onlyfansLoggedIn = false)
            )
        ) {
            onlyfansScanning = true
            const scan_interval = me.scan_interval || 172800000, passed_time = diffMilliseconds(me.onlyfans.scanned_at)
            if (!me.onlyfans.scanned_at || passed_time >= scan_interval) {
                me.onlyfans.subscribePrice = onlyfans.subscribePrice
                me.onlyfans.performerTop = onlyfans.performerTop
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
    let interval = random(10000, 30000), me, onlyfans, hit_daily_max_limit
    hit_onlyfans_daily_limit = false
    try {
        const {status, scan, follow} = await browser.get({status: null, scan: {fans: []}, follow: {fans: []}}),
            possible_follow = followofLoggedIn && onlyfansLoggedIn && !onlyfansFollowing
                && status === 'following'
                && (me = await followofRequest.profile())
                && (me.email || (me.status === 'Unauthorized' && (followofLoggedIn = false)))
                && me.follow_tool && (me.follow_active_subs || me.follow_expired_subs) && me.onlyfans
                && (!me.follow_limit || me.follow_limit > me.onlyfans.total_followed)
                && !(hit_daily_max_limit = isToday(me.onlyfans.followed_at) && me.daily_max_follow
                        && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
                )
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
            && (((onlyfans = await onlyfansRequest.profile()).id && me.onlyfans.id === onlyfans.id)
                || (onlyfansLoggedIn = false)
            )
        ) {
            onlyfansFollowing = true
            if (me.follow_order == 3) follow.fans.sort((a, b) => b.last_seen - a.last_seen)
            else if (me.follow_order == 2) follow.fans.sort((a, b) => b.totalSumm - a.totalSumm)
            else if (me.follow_order == 1) follow.fans.sort((a, b) => b.subscribe_at - a.subscribe_at)
            else follow.fans.sort((a, b) => a.subscribe_at - b.subscribe_at)
            let which, fan, result
            do {
                which = fan = null
                for (let i = 0; i < 2; i++) {
                    if (me.follow_priority === 'expired') {
                        if (!i && me.follow_expired_subs) which = 'expired'
                        if ((i || !which) && me.follow_active_subs) which = 'active'
                    } else {
                        if (!i && me.follow_active_subs) which = 'active'
                        if ((i || !which) && me.follow_expired_subs) which = 'expired'
                    }
                    if (fan = which && follow.fans.find(el => el.active === (which == 'active'))) break
                }
                if (!fan) {
                    browser.send({
                        signal: 'NoUsersToFollow',
                        active: me.follow_active_subs,
                        expired: me.follow_expired_subs
                    })
                    break
                }
                result = await followofRequest.checkSub(me.onlyfans.id, fan.id)
                if (['Unauthorized', 'NetworkError'].includes(result.status)) {
                    if (result.status === 'Unauthorized') {
                        followofLoggedIn = false
                        browser.send({signal: 'Logout'})
                    }
                    fan = null
                    break
                } else if (result.allowed) break
                follow.fans = follow.fans.filter(el => el.id != fan.id)
                browser.save({follow: follow})
            } while (follow.fans.length)
            if (fan) {
                result = await onlyfansRequest.followFan(fan.id)
                if (result && result.id) {
                    follow.fans = follow.fans.filter(el => el.id != fan.id)
                    me.onlyfans.total_followed++
                    me.onlyfans.followed_active += (which == 'active' ? 1 : 0)
                    me.onlyfans.followed_expired += (which == 'expired' ? 1 : 0)
                    me.onlyfans.followed_at = new Date().getTime()
                    me.onlyfans.following++
                    result = await followofRequest.saveFollow({
                        onlyfans_id: me.onlyfans.id,
                        followed_at: me.onlyfans.followed_at,
                        ...fan
                    })
                    if (result.status === 'OK') {
                        const response = {
                            signal: 'FollowedFan',
                            total_followed: result.total_followed,
                            today_followed: result.today_followed,
                            number:  {
                                active: result.active,
                                expired: result.expired,
                                following: result.following,
                            },
                        }
                        browser.send(response), updateWebNumbers(response)
                        hit_daily_max_limit = me.daily_max_follow
                            && me.daily_max_follow <= me.onlyfans.followed_active + me.onlyfans.followed_expired
                        if (!hit_daily_max_limit) {
                            const follow_min_interval = me.follow_min_interval || 30000,
                                follow_max_interval = me.follow_max_interval || 90000
                            interval = random(follow_min_interval, follow_max_interval)
                        }
                        browser.save({follow: follow})
                    } else if (result.status === 'Unauthorized') {
                        followofLoggedIn = false
                        browser.send({signal: 'Logout'})
                    }
                } else if (result === 'Not found') {
                    follow.fans = follow.fans.filter(el => el.id != fan.id)
                    followofRequest.skipError(me.onlyfans.id, fan.id)
                } else if (result === 'Daily limit exceeded') {
                    hit_onlyfans_daily_limit = true
                    browser.send({signal: 'HitOnlyfansLimit'})
                } else if (result !== 'NetworkError') {
                    onlyfansLoggedIn = false
                    browser.send({signal: 'OnlyfansLogout'})
                }
            }
            onlyfansFollowing = false
        }
        if (hit_daily_max_limit) interval = millisecondsUntilTomorrow()
        else if (!possible_follow) interval = 10000
        else if (hit_onlyfans_daily_limit) interval = 3 * 3600 * 1000
    } catch (err) {
        console.error(err)
        onlyfansFollowing && (onlyfansFollowing = false)
        followofRequest.log({
            type: 'error',
            log: `Autofollow Fans Error. Details: "${err.stack || err}"`
        })
    }
    next_follow_time = Math.floor(interval / 1e3)
    setTimeout(autoFollowFans, interval)
}

autoScanFans()
autoFollowFans()

setInterval(() => {
    next_follow_time && next_follow_time--
    browser.send({
        signal: 'NextFollowTime',
        time: next_follow_time,
    })
}, 1000)
