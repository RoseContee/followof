import browser from './chrome'

class FollowOF {
    constructor() {
        //this.baseURL = `http://localhost/followof`
        //this.baseURL = `https://b4u2k.com/followof`
        //this.baseURL = `https://followof.com`
        this.baseURL = `https://test.followof.com`
        this.baseAPIURL = `${this.baseURL}/api/app`

        this.site = 'followof'

        this.offLog = ['/refresh-token', '/login', '/register', '/log', '/log/api']
    }
    async open(path) {
        const { access_token } = await browser.get({access_token: null})
        const query = access_token ? `?authsession=${access_token}` : '',
            url = this.baseURL + (path || '') + query
        return browser.open({url: url})
    }
    async fetch(url, config) {
        let { guard } = config,
            { access_token } = await browser.get({access_token: null})
        if (guard === 'auth' && !access_token) return {}
        else if (guard === 'guest') access_token = null
        return new Promise(resolve => {
            fetch(this.baseAPIURL + url, {
                ...config,
                headers: {
                    'accept': 'application/json, text/plain, */*',
                    'content-type': 'application/json',
                    ...(access_token ? {'Authorization': `Bearer ${access_token}`} : {}),
                    ...config.headers
                }
            }).then(async response => {
                let status = response.status, res
                try {
                    res = await response.json()
                } catch {
                    return resolve({})
                }
                if (status === 401 && !['/refresh-token', '/login', '/register'].includes(url)) {
                    const result = await this.refresh()
                    if (result.access_token) {
                        return resolve(await this.fetch(url, config))
                    }
                } else if ((status < 200 || status >= 300) && !this.offLog.includes(url)) {
                    this.logAPI({
                        site: this.site,
                        url: url,
                        method: config.method,
                        body: config.body,
                        status: status,
                        response: JSON.stringify(res)
                    })
                }
                resolve(res)
            }).catch(async error => {
                resolve({status: 'NetworkError'})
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
    async signinfo() {
        return await this.get(`/signinfo`)
    }
    async log(log) {
        return await this.post(`/log`, log, {
            guard: 'auth'
        })
    }
    async logAPI(log) {
        return await this.post(`/log/api`, log, {
            guard: 'auth'
        })
    }
    async refresh() {
        const response = await this.post('/refresh-token', {
            guard: 'auth'
        })
        browser.save({access_token: response.access_token || null})
        return response
    }
    async login(payload) {
        return await this.post(`/login`, payload, {
            guard: 'guest'
        })
    }
    async register(payload) {
        return await this.post(`/register`, payload, {
            guard: 'guest'
        })
    }
    async profile() {
        return await this.get(`/v1/me?t=${new Date().getTime()}`, {
            guard: 'auth'
        })
    }
    async saveProfile(payload) {
        return await this.post(`/v1/me`, payload, {
            guard: 'auth'
        })
    }
    async attachOnlyfans(payload) {
        return await this.post(`/v1/onlyfans`, payload, {
            guard: 'auth'
        })
    }
    async saveSubs(onlyfans_id, subs) {
        return await this.post(`/v1/onlyfans/${onlyfans_id}/subs`, {
            subs: subs
        }, {
            guard: 'auth'
        })
    }
    async saveScan(onlyfans) {
        return await this.put(`/v1/onlyfans/${onlyfans.id}/scan`, {
            subscribePrice  : onlyfans.subscribePrice,
            performerTop    : onlyfans.performerTop,
            lifetime_balance: onlyfans.lifetime_balance,
            pending_balance : onlyfans.pending_balance,
            payout_stats    : onlyfans.payout_stats,
            all             : onlyfans.all,
            active          : onlyfans.active,
            expired         : onlyfans.expired,
            following       : onlyfans.following,
            scanned_at      : onlyfans.scanned_at
        }, {
            guard: 'auth'
        })
    }
    async checkSub(onlyfans, subId) {
        return await this.get(`/v1/onlyfans/${onlyfans}/subs/${subId}`, {
            guard: 'auth'
        })
    }
    async saveFollow(follow) {
        return await this.put(`/v1/onlyfans/${follow.onlyfans_id}/follow/${follow.id}`, {
            active: follow.active,
            followed_at: follow.followed_at
        }, {
            guard: 'auth'
        })
    }
    async skipError(onlyfans_id, subId) {
        return await this.put(`/v1/onlyfans/${onlyfans_id}/skip`, {
            sub_id: subId
        }, {
            guard: 'auth'
        })
    }
    async updateFollowStatus(onlyfans_id, subId, status) {
        return await this.put(`/v1/onlyfans/${onlyfans_id}/updateFollowStatus`, {
            sub_id: subId,
            status: status,
        }, {
            guard: 'auth'
        })
    }
}
export default new FollowOF()
