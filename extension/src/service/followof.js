import browser from './chrome'

class FollowOF {
    constructor() {
        //this.baseURL = `http://localhost/followof`
        this.baseURL = `https://b4u2k.com/followof`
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
        const { access_token } = await browser.get({access_token: null})
        return new Promise(resolve => {
            fetch(this.baseAPIURL + url, {
                ...config,
                headers: {
                    'accept': 'application/json, text/plain, */*',
                    'content-type': 'application/json',
                    'Authorization': `Bearer ${access_token}`,
                    ...config.headers
                }
            }).then(async response => {
                const status = response.status, res = await response.json()
                if (status === 401 && !['/refresh-token', '/login', '/register'].includes(url)) {
                    const result = await this.refresh()
                    if (result.access_token) {
                        return resolve(await fetch(url, config))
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
            }).catch(error => {
                this.log({
                    type: 'error',
                    log: `FollowOF API Error. Details: "${error.stack || error}"`
                })
                resolve({})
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
    async settings() {
        return await this.get(`/settings`)
    }
    async log(log) {
        return await this.post(`/log`, log)
    }
    async logAPI(log) {
        return await this.post(`/log/api`, log)
    }
    async refresh() {
        const response = await this.post('/refresh-token')
        browser.save({access_token: response.access_token || null})
        return response
    }
    async login(payload) {
        return await this.post(`/login`, payload)
    }
    async register(payload) {
        return await this.post(`/register`, payload)
    }
    async profile() {
        return await this.get(`/v1/me?t=${new Date().getTime()}`)
    }
    async saveProfile(payload) {
        return await this.post(`/v1/me`, payload)
    }
    async attachOnlyfans(payload) {
        return await this.post(`/v1/onlyfans`, payload)
    }
    async saveSubs(onlyfans_id, subs) {
        return await this.post(`/v1/onlyfans/${onlyfans_id}/subs`, {
            subs: subs
        })
    }
    async saveScan(onlyfans) {
        return await this.put(`/v1/onlyfans/${onlyfans.id}/scan`, {
            pending_balance: onlyfans.pending_balance,
            all: onlyfans.all,
            active: onlyfans.active,
            expired: onlyfans.expired,
            following: onlyfans.following,
            scanned_at: onlyfans.scanned_at
        })
    }
    async saveFollow(follow) {
        return await this.put(`/v1/onlyfans/${follow.onlyfans_id}/follow/${follow.id}`, {
            active: follow.active,
            followed_at: follow.followed_at
        })
    }
}
export default new FollowOF()
