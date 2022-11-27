import axios from 'axios'
import router from '../../router'
import authService from '../../service/auth'

let isRefreshingAccessToken = false
let requests = []

const onAccessTokenRefreshed = access_token => {
    requests = requests.filter(callback => callback(access_token))
}

const addRequestQueue = callback => requests.push(callback)

export default {
    requestInterceptor: config => {
        const token = authService.adminToken()
        token && (config.headers['Authorization'] = `Bearer ${token}`)
        const guard = config.headers['guard']
        if (guard === 'guest:admin') {
            delete config.headers['Authorization']
        } else if (guard === 'auth:admin' && !token) {
            config.cancelToken = new axios.CancelToken(cancel => cancel('Unauthorized'))
        }
        delete config.headers['guard']
        return config
    },

    requestRejectedInterceptor: error => {
        return Promise.reject(error)
    },

    responseInterceptor: response => {
        return response
    },

    responseRejectedInterceptor: error => {
        const { config, response } = error
        const originalRequest = config
        if ((response || {}).status === 401 && config.url !== 'login') {
            if (config.url !== 'refresh-token') {
                if (!isRefreshingAccessToken) {
                    isRefreshingAccessToken = true
                    authService.refreshAdminToken().then(response => {
                        isRefreshingAccessToken = false
                        onAccessTokenRefreshed(response.data.access_token)
                    })
                }

                return new Promise((resolve) => {
                    addRequestQueue(access_token => {
                        originalRequest.headers.Authorization = 'Bearer ' + access_token
                        resolve(axios(originalRequest))
                    })
                })
            }
            isRefreshingAccessToken = false
            requests = []
            authService.removeAdminToken()
            router.push({name: 'admin.logout'})
        }
        return Promise.reject(error)
    }
}
