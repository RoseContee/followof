import axios from 'axios'
import router from '../../router'
import authService from '../../service/auth'

let isRefreshingAccessToken = false, isAlreadyRefreshAttempted = false
let requests = []

const onAccessTokenRefreshed = access_token => {
    requests = requests.filter(callback => callback(access_token))
}

const addRequestQueue = callback => requests.push(callback)

export default {
    requestInterceptor: config => {
        const guard = config.headers['guard']
        if (guard) {
            const token = authService.userToken()
            if (guard === 'guest:user') {
            } else if (guard === 'auth:user') {
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`
                } else {
                    config.cancelToken = new axios.CancelToken(cancel => cancel('Unauthorized'))
                }
            }
            delete config.headers['guard']
        }
        return config
    },

    requestRejectedInterceptor: error => {
        return Promise.reject(error)
    },

    responseInterceptor: response => {
        if (response.config.url !== 'refresh-token') {
            isAlreadyRefreshAttempted = false
        }
        return response
    },

    responseRejectedInterceptor: error => {
        const { config, response } = error
        const originalRequest = config
        if (response && response.status === 401 && config.url !== 'login') {
            if (!(config.method === 'delete' && config.url === 'account')) {
                if (!isAlreadyRefreshAttempted && config.url !== 'refresh-token') {
                    isAlreadyRefreshAttempted = true
                    if (!isRefreshingAccessToken) {
                        isRefreshingAccessToken = true
                        authService.userRefreshToken().then(response => {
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
            }
            isRefreshingAccessToken = isAlreadyRefreshAttempted = false
            requests = []
            authService.removeUserToken()
            const { guard } = router.currentRoute.value.meta
            if ((config.url !== 'me' && config.url !== 'refresh-token') || guard === 'auth:user') {
                router.push({name: 'logout'})
            }
        }
        return Promise.reject(error)
    }
}
