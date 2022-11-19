import { openPage, getStorage, saveStorage } from './chrome'

const baseUrl = `http://localhost/followof/public`
//const baseUrl = `https://b4u2k.com/followof/public`
export const baseAPIURL = `${baseUrl}/api/v1`
const site = 'followof'

export const openFollowOF = path => openPage({url: baseUrl + (path || '')})

const fetchFollowOF = async ({guard, url, method, path, body}) => {
    !url && (url = baseAPIURL + path)
    const {access_token} = guard != 'guest' && await getStorage({access_token: null}) || {}
    return new Promise(resolve => {
        fetch(url, {
            method: method,
            body: body && JSON.stringify(body),
            headers: {
                'accept'      : 'application/json, text/plain, */*',
                'content-type': 'application/json',
                ...(access_token && {'Authorization': `Bearer ${access_token}`} || {})
            }
        }).then(async res => {
            const status = res.status, response = await res.json()
            if (status == 401) await saveStorage({access_token: null, me: {}})
            else if ((status < 200 || status >= 300)
                && !['/login', '/register', '/log', '/log/api'].includes(path)
            ) {
                followofSaveAPILog({
                    site: site,
                    url: url,
                    method: method,
                    body: body && JSON.stringify(body) || null,
                    status: status,
                    response: response && JSON.stringify(response) || null
                })
            }
            resolve(response)
        }).catch(err => {
            followofSaveLog({
                type: 'error',
                log: `FollowOF API Error. Details: "${err.stack || err}"`
            })
            resolve({})
        })
    })
}

export const followofSaveLog = async log => {
    return await fetchFollowOF({
        method: 'POST',
        url: `${baseUrl}/api/log`,
        body: log
    })
}

export const followofSaveAPILog = async log => {
    return await fetchFollowOF({
        method: 'POST',
        url: `${baseUrl}/api/log/api`,
        body: log
    })
}

export const followofRegister = async body => {
    return await fetchFollowOF({
        guard: 'guest',
        method: 'POST',
        path: `/register`,
        body: body
    })
}

export const followofLogin = async body => {
    return await fetchFollowOF({
        guard: 'guest',
        method: 'POST',
        path: `/login`,
        body: body
    })
}

export const followofProfile = async () => {
    const me = await fetchFollowOF({
        method: 'GET',
        path: `/me?t=${new Date().getTime()}`
    })
    me.email && await saveStorage({me: me})
    return me
}

export const followofSaveProfile = async profile => {
    return await fetchFollowOF({
        method: 'POST',
        path: `/me`,
        body: profile
    })
}

export const followofAttachOnlyfans = async onlyfans => {
    return await fetchFollowOF({
        method: 'POST',
        path: `/onlyfans`,
        body: onlyfans
    })
}

export const followofSaveSubs = async (onlyfans_id, subs) => {
    return await fetchFollowOF({
        method: 'POST',
        path: `/onlyfans/${onlyfans_id}/subs`,
        body: {
            subs: subs
        }
    })
}

export const followofSaveScan = async onlyfans => {
    return await fetchFollowOF({
        method: 'PUT',
        path: `/onlyfans/${onlyfans.id}/scan`,
        body: {
            all: onlyfans.all,
            active: onlyfans.active,
            expired: onlyfans.expired,
            following: onlyfans.following,
            scanned_at: onlyfans.scanned_at
        }
    })
}

export const followofSaveFollow = async follow => {
    return await fetchFollowOF({
        method: 'PUT',
        path: `/onlyfans/${follow.onlyfans_id}/follow/${follow.id}`,
        body: {
            active: follow.active,
            followed_at: follow.followed_at
        }
    })
}