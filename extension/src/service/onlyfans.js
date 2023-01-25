import browser from './chrome'
import { sleep } from '../lib/utils'
import getSign from '../lib/sign'
import followof from './followof'

class Onlyfans {
    constructor() {
        this.baseURL = `https://onlyfans.com`
        this.baseAPIURL = `${this.baseURL}/api2/v2`

        this.site = 'onlyfans'
    }
    async signinfo(retries = 0) {
        let url = ((await followof.signinfo()) || {}).signinfo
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
            return {error: true}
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
                if (status >= 200 && status < 300) return resolve(res)
                if ([400, 429].includes(status)) {
                    if (!retries) {
                        const message = (res && res.error && res.error.message) || ''
                        if (['Something went wrong. [29141B1D]', 'Something went wrong. [BB91C8D6]'].includes(message)) {
                            this.open('/', false), console.warn('app_token or x_bc is expired.')
                        } else if (message.indexOf('refresh the page') !== -1) {
                            this.signinfo(), console.warn('Signinfo is expired.')
                        } else if (message.indexOf('Daily limit exceeded') !== -1) {
                            return resolve('Daily limit exceeded')
                        } else if (message.indexOf('User not found') !== -1) {
                            return resolve('Not found')
                        } else {
                            return resolve({error: true})
                        }
                    }
                    if (retries < 10) {
                        await sleep(Math.min(Math.pow(2, retries) * 600, 10 * 1e3))
                        return resolve(await this.fetch(path, config, retries + 1))
                    }
                    console.warn('Max retries attempts reached.')
                }
                if (status !== 401) {
                    followof.logAPI({
                        site: this.site,
                        url: url,
                        method: config.method,
                        body: config.body,
                        status: status,
                        response: JSON.stringify(res)
                    })
                }
                return resolve({error: true})
            }).catch(error => {
                return resolve(error.name === 'AbortError' ? 'AbortError' : 'NetworkError')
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
    async delete(url, body, config) {
        return await this.fetch(url, {
            ...config,
            method: 'DELETE',
            body: JSON.stringify(body),
        })
    }
    async profile() {
        const profile = await this.get(`/users/me`)
        if (profile && profile.id) {
            return {
                id            : profile.id,
                name          : profile.name,
                username      : profile.username,
                avatar        : profile.avatarThumbs && Object.values(profile.avatarThumbs)[0] || profile.avatar,
                subscribePrice: profile.subscribePrice,
                performerTop  : profile.performerTop,
            }
        }
        return profile
    }
    async balances(abort) {
        const balances = await this.get(`/payouts/balances`, {
            signal: (abort || {}).signal
        })
        if (balances && (balances.payoutAvailable !== undefined || balances.payoutPending !== undefined)) {
            return {
                lifetime: {
                    value: balances.payoutAvailable
                },
                pending: {
                    value: balances.payoutPending
                }
            }
        }
        return balances
    }
    async payoutStats(abort) {
        const timeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone
        return await this.get(`/payouts/stats?timeZone=${timeZone}`, {
            signal: (abort || {}).signal
        })
    }
    async subsCount(abort) {
        return await this.get(`/subscriptions/count/all`, {
            signal: (abort || {}).signal
        })
    }
    async followingCount(limit, abort) {
        const url = `/lists?offset=0&skip_users=all&limit=${limit}&format=infinite`
        const lists = await this.get(url, {
            signal: (abort || {}).signal
        })
        if (lists && lists.list && Array.isArray(lists.list)) {
            const following = lists.list.find(list => list.type === 'following')
            return {
                following: {
                    value: following && Number(following.usersCount) || 0
                }
            }
        }
        return lists
    }
    async subscribers(limit, offset, type, abort) {
        const url = `/subscriptions/subscribers?limit=${limit}&offset=${offset}&sort=desc&field=last_activity&type=${type}`
        return await this.get(url, {
            signal: (abort || {}).signal
        })
    }
    async followFan(fan_id) {
        return await this.post(`/users/${fan_id}/subscribe`, {
            source: "fans"
        })
    }
    async userProfile(fan_id) {
        return await this.get(`/users/${fan_id}`)
    }
    async reasons() {
        return await this.get(`/unsubscribe/reasons`)
    }
    async unfollowFan(fan_id, reason) {
        return await this.delete(`/users/${fan_id}/subscribe`, {
            reason: reason
        })
    }
}
export default new Onlyfans()
