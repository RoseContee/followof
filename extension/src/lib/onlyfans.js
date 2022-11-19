import { openPage, getStorage, saveStorage, closeTab } from './chrome'
import { sleep } from './utils'
import getSign from '@/lib/sign'
import { followofSaveAPILog, followofSaveLog } from './followof'

const onlyfansUrl = `https://onlyfans.com`
export const onlyfansAPIURL = `${onlyfansUrl}/api2/v2`
const site = 'onlyfans'

export const openOnlyfans = async (path, active = true) => {
    return await openPage({
        url: onlyfansUrl + (path || ''),
        active: active
    })
}

const getSigninfo = (retries = 0) => {
    return new Promise(async (resolve, reject) => {
        const {me} = await getStorage({me: {}})
        const url = me.signinfo_link || 'https://ofautofollower.com/pilot/onlyfans/signinfo.json'
        fetch(url)
            .then(async res => {
                const status = res.status, response = await res.json()
                if (response.first_number) await saveStorage({signinfo: response})
                else if (retries < 10) await getSigninfo(retries + 1)
                else {
                    await saveStorage({signinfo: null})
                    followofSaveAPILog({
                        site: site,
                        url: url,
                        method: 'GET',
                        status: status,
                        response: response && JSON.stringify(response) || null
                    })
                }
            })
            .catch(async err => {
                console.error('Cannot fetch signinfo')
                await saveStorage({signinfo: null})
                followofSaveLog({
                    type: 'error',
                    log: `Cannot fetch signinfo. Details: "${err.stack || err}"`
                })
            })
            .finally(() => resolve())
    })
}

const fetchOnlyfans = async (params, retries = 0) => {
    const {method, path, body, options} = params, url = onlyfansAPIURL + path
    let {signinfo} = await getStorage({signinfo: null})
    if (!signinfo) {
        await getSigninfo(), sleep(100)
        signinfo = (await getStorage({signinfo: null})).signinfo
    }
    if (!signinfo) {
        console.error('Cannot find signinfo')
        followofSaveLog({
            type: 'error',
            log: `Cannot find signinfo`
        })
        return null
    }
    const {app_token, x_bc} = await getStorage({app_token: null, x_bc: null}),
        time = new Date().getTime(), sign = getSign(time, url, signinfo)
    return new Promise(resolve => {
        fetch(url, {
            method: method,
            signal: options && options.signal,
            headers: {
                'accept'   : 'application/json, text/plain, */*',
                'app-token': app_token,
                'x-bc'     : x_bc,
                'time'     : time,
                'sign'     : sign,
                ...(body && {'content-type': 'application/json'} || {}),
                ...(options && options.headers || {}),
            },
            ...(body && {body: JSON.stringify(body)} || {}),
        }).then(async res => {
            const {status} = res, response = await res.json()
            if ((status >= 200 && status < 300) || status == 401) return resolve(response)
            if (![400, 429, 504].includes(status)) {
                followofSaveAPILog({
                    site: site,
                    url: url,
                    method: method,
                    body: body && JSON.stringify(body) || null,
                    status: status,
                    response: response && JSON.stringify(response) || null
                })
                return resolve(response)
            }
            if (!retries) {
                const message = (response && response.error && response.error.message) || ''
                if (['Something went wrong. [29141B1D]', 'Something went wrong. [BB91C8D6]'].includes(message)) {
                    openOnlyfans('/', false), console.warn('app_token or x_bc is expired.')
                } else if (message.indexOf('refresh the page') !== -1) {
                    await getSigninfo(), console.warn('Signinfo is expired.')
                }
            }
            const max_retries = (options && options.maxRetries) || 10, max_delay = 10 * 1e3
            if (retries < max_retries) {
                await sleep(Math.min(Math.pow(2, retries) * 600, max_delay))
                return resolve(await fetchOnlyfans(params, retries + 1))
            }
            console.warn('Max retries attempts reached.')
            followofSaveAPILog({
                site: site,
                url: url,
                method: method,
                body: body && JSON.stringify(body) || null,
                status: status,
                response: response && JSON.stringify(response) || null
            })
            return resolve(response)
        }).catch(err => {
            followofSaveLog({
                type: 'error',
                log: `Onlyfans API Error. Details: "${err.stack || err}"`
            })
            return resolve(null)
        })
    })
}

export const onlyfansProfile = async () => {
    const profile = await fetchOnlyfans({
        method: 'GET',
        path: `/users/me`
    })
    if (profile && profile.id) {
        const onlyfans = {
            id: profile.id,
            name: profile.name,
            username: profile.username,
        }
        const avatarThumbs = profile.avatarThumbs
        for (const key in avatarThumbs) {
            onlyfans.avatar = avatarThumbs[key]
            break
        }
        !onlyfans.avatar && (onlyfans.avatar = profile.avatar)
        return onlyfans
    }
    return null
}

export const onlyfansAllCount = async abort => {
    const subscriptions = await fetchOnlyfans({
        method: 'GET',
        path: `/subscriptions/count/all`,
        options: {
            signal: abort && abort.signal
        }
    })
    return subscriptions && subscriptions.subscribers || null
}

export const onlyfansFollowingCount = async abort => {
    const {me} = await getStorage({me: {}}), limit = me.fetch_limit || 10
    const lists = await fetchOnlyfans({
        method: 'GET',
        path: `/lists?offset=0&skip_users=all&limit=${limit}&format=infinite`,
        options: {
            signal: abort && abort.signal
        }
    })
    if (lists && lists.list && Array.isArray(lists.list)) {
        let following
        lists.list.forEach(list => list.type == 'following' && (following = list.usersCount))
        return {following: Number(following) || '-'}
    }
    return null
}

export const onlyfansSubscribers = async (limit, offset, type, abort) => {
    const subscribers = await fetchOnlyfans({
        method: 'GET',
        path: `/subscriptions/subscribers?limit=${limit}&offset=${offset}&sort=desc&field=last_activity&type=${type}`,
        options: {
            signal: abort && abort.signal
        }
    })
    return Array.isArray(subscribers) && subscribers || null
}

export const onlyfansFollowFan = async (fan_id) => {
    const fan = await fetchOnlyfans({
        method: 'POST',
        path: `/users/${fan_id}/subscribe`,
        body: {
            source: "fans"
        }
    })
    return !!(fan && fan.id)
}