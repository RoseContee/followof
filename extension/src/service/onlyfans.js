import browser from './chrome'
import {sleep} from '../lib/utils'
import getSign from '../lib/sign'
import followof from './followof'

class Onlyfans {
    constructor() {
        this.baseURL = `https://onlyfans.com`
        this.baseAPIURL = `${this.baseURL}/api2/v2`

        this.site = 'onlyfans'
    }
    async signinfo(retries = 0) {
        let { settings } = await browser.get({settings: {}})
        let url = (settings || await followof.settings()).signinfo_link
            || 'https://ofautofollower.com/pilot/onlyfans/signinfo.json'
        return new Promise(async resolve => {
            fetch(url).then(async response => {
                const status = response.status, res = await response.json()
                if (res.first_number) await browser.save({signinfo: res})
                else if (retries < 10) await this.signinfo(retries + 1)
                else {
                    await browser.save({signinfo: null})
                    followof.logAPI({
                        site: this.site,
                        url: url,
                        method: 'GET',
                        status: status,
                        response: JSON.stringify(res)
                    })
                }
            }).catch(async err => {
                console.error('Cannot fetch signinfo')
                await browser.save({signinfo: null})
                followof.log({
                    type: 'error',
                    log: `Cannot fetch signinfo. Details: "${err.stack || err}"`
                })
            }).finally(() => resolve())
        })
    }
    async open(path, active = true) {
        return await browser.open({
            url: this.baseURL + (path || ''),
            active: active
        })
    }
    async fetch(path, config, retries = 0) {
        let { signinfo } = await browser.get({signinfo: null})
        if (!signinfo) {
            await this.signinfo()
            signinfo = (await browser.get({signinfo: null})).signinfo
        }
        if (!signinfo) {
            console.error('Cannot find signinfo')
            await followof.log({
                type: 'error',
                log: `Cannot find signinfo`
            })
            return null
        }
        const { app_token, x_bc } = await browser.get({app_token: null, x_bc: null}),
            time = new Date().getTime(), url = this.baseAPIURL + path,
            sign = getSign(time, url, signinfo)
        return new Promise(resolve => {
            fetch(url, {
                ...config,
                headers: {
                    'accept'   : 'application/json, text/plain, */*',
                    'app-token': app_token,
                    'x-bc'     : x_bc,
                    'time'     : time,
                    'sign'     : sign,
                    ...(config.body && {'content-type': 'application/json'} || {}),
                    ...config.headers,
                }
            }).then(async response => {
                const {status} = response, res = await response.json()
                if ((status >= 200 && status < 300) || status === 401) return resolve(res)
                if (![400, 429, 504].includes(status)) {
                    followof.logAPI({
                        site: this.site,
                        url: url,
                        method: config.method,
                        body: config.body,
                        status: status,
                        response: JSON.stringify(res)
                    })
                    return resolve(res)
                }
                if (!retries) {
                    const message = (res && res.error && res.error.message) || ''
                    if (['Something went wrong. [29141B1D]', 'Something went wrong. [BB91C8D6]'].includes(message)) {
                        this.open('/', false), console.warn('app_token or x_bc is expired.')
                    } else if (message.indexOf('refresh the page') !== -1) {
                        this.signinfo(), console.warn('Signinfo is expired.')
                    }
                }
                if (retries < 10) {
                    await sleep(Math.min(Math.pow(2, retries) * 600, 10 * 1e3))
                    return resolve(await this.fetch(path, config, retries + 1))
                }
                console.warn('Max retries attempts reached.')
                followof.logAPI({
                    site: this.site,
                    url: url,
                    method: config.method,
                    body: config.body,
                    status: status,
                    response: JSON.stringify(res)
                })
                return resolve(res)
            }).catch(error => {
                console.log(error)
                if (error.name !== 'AbortError') {
                    followof.log({
                        type: 'error',
                        log: `Onlyfans API Error. Details: "${error.stack || error}"`
                    })
                    return resolve(null)
                }
                return resolve('AbortError')
            })
        })
    }
    async get(url, config) {
        return await this.fetch(url, {
            ...config,
            method: 'GET',
        })
    }
    async post(url, body, config) {
        return await this.fetch(url, {
            ...config,
            method: 'POST',
            body: JSON.stringify(body),
        })
    }
    async put(url, body, config) {
        return await this.fetch(url, {
            ...config,
            method: 'PUT',
            body: JSON.stringify(body),
        })
    }
    async profile() {
        const profile = await this.get(`/users/me`) || {}
        if (profile.id) {
            return {
                id: profile.id,
                name: profile.name,
                username: profile.username,
                avatar: profile.avatarThumbs && Object.values(profile.avatarThumbs)[0] || profile.avatar
            }
        }
        return null
    }
    async balances() {
        const balances = await this.get(`/payouts/balances`) || {}
        if (balances.payoutPending !== undefined) {
            return {pending_balance: balances.payoutPending}
        }
        return null
    }
    async subsCount(abort) {
        const subscriptions = await this.get(`/subscriptions/count/all`, {
            signal: (abort || {}).signal
        }) || {}
        return subscriptions.subscribers || subscriptions === 'AbortError' && 'AbortError' || null
    }
    async followingCount(abort) {
        let { settings } = await browser.get({settings: {}}),
            limit = (settings || await followof.settings()).fetch_limit || 10
        const url = `/lists?offset=0&skip_users=all&limit=${limit}&format=infinite`
        const lists = await this.get(url, {
            signal: (abort || {}).signal
        }) || {}
        if (lists.list && Array.isArray(lists.list)) {
            let following
            lists.list.find(list => list.type === 'following' && (following = list.usersCount))
            return {following: Number(following) || 0}
        }
        return lists === 'AbortError' && 'AbortError' || null
    }
    async subscribers(limit, offset, type, abort) {
        const url = `/subscriptions/subscribers?limit=${limit}&offset=${offset}&sort=desc&field=last_activity&type=${type}`
        const subscribers = await this.get(url, {
            signal: (abort || {}).signal
        })
        console.log(subscribers)
        return Array.isArray(subscribers) && subscribers || subscribers === 'AbortError' && 'AbortError' || []
    }
    async followFan(fan_id) {
        const fan = await this.post(`/users/${fan_id}/subscribe`, {
            source: "fans"
        })
        return !!(fan && fan.id)
    }
}
export default new Onlyfans()
