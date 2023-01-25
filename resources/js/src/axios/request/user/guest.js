import axios from 'axios'
import interceptors from '../../interceptors/user'
import authService from '../../../service/auth'
import { userBaseURL as baseURL } from '../config'

class Guest {
    constructor() {
        this.axios = axios.create({
            baseURL: baseURL,
            headers: { guard: 'guest:user' }
        })
        this.axios.interceptors.request.use(interceptors.requestInterceptor, interceptors.requestRejectedInterceptor)
        this.axios.interceptors.response.use(interceptors.responseInterceptor, interceptors.responseRejectedInterceptor)
    }

    login(payload) {
        const request = this.axios.post('login', payload)
        request.then(response => authService.saveUserToken(response.data.access_token))
        return request
    }

    refreshToken() {
        const request = this.axios.post('refresh-token', null, {
            headers: { guard: 'auth:user' }
        })
        request.then(response => authService.saveUserToken(response.data.access_token))
        return request
    }

    forgot(payload) {
        return this.axios.post('password-forgot', payload)
    }

    resetToken(token) {
        return this.axios.get('password-reset-token?token=' + token)
    }

    reset(payload) {
        return this.axios.post('password-reset', payload)
    }

    register(payload, query) {
        const request = this.axios.post('register', payload, {
            params: query
        })
        request.then(response => authService.saveUserToken(response.data.access_token))
        return request
    }
}
export default new Guest()
