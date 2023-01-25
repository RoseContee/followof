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
        const token = authService.userToken()
        token && (config.headers['Authorization'] = `Bearer ${token}`)
        const guard = config.headers['guard']
        if (guard === 'guest:user') {
            delete config.headers['Authorization']
        } else if (guard === 'auth:user' && !token) {
            config.cancelToken = new axios.CancelToken(cancel => cancel('Unauthorized'))
        }
        delete config.headers['guard']
        return config
    },

    requestRejectedInterceptor: error => {
        return Promise.reject(error)
    },

    responseInterceptor: response => {
        if (response.config.url === 'me' && !response.data.active) {
            response.data = null
            router.push({name: 'logout'})
        }
        return response
    },

    responseRejectedInterceptor: error => {
        const { config, response } = error
        const originalRequest = config
        if ((response || {}).status === 401 && config.url !== 'login') {
            if ((config.method !== 'delete' || config.url !== 'account') && config.url !== 'refresh-token') {
                if (!isRefreshingAccessToken) {
                    isRefreshingAccessToken = true
                    authService.refreshUserToken().then(response => {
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
            router.push({name: 'logout'})
        }
        if ((response || {}).status === 403 && config.url === 'refresh-token') {
            isRefreshingAccessToken = false
            requests = []
            router.push({name: 'logout'})
        }
        return Promise.reject(error)
    }
}
