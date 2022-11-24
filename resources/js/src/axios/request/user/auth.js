import axios from 'axios'
import interceptors from '../../interceptors/user'
import { baseURL } from './config'

class Auth {
    constructor() {
        this.axios = axios.create({
            baseURL: baseURL,
            headers: { guard: 'auth:user' }
        })
        this.axios.interceptors.request.use(interceptors.requestInterceptor, interceptors.requestRejectedInterceptor)
        this.axios.interceptors.response.use(interceptors.responseInterceptor, interceptors.responseRejectedInterceptor)
    }

    profile() {
        return this.axios.get('me')
    }

    dashboard() {
        const now = new Date().getTime()
        return this.axios.get(`dashboard?t=${now}`)
    }

    subs() {
        return this.axios.get('subs')
    }

    saveProfile(payload) {
        return this.axios.post('profile', payload)
    }

    updateAccount(payload) {
        return this.axios.put('account', payload)
    }

    updatePassword(payload) {
        return this.axios.put('password', payload)
    }

    closeAccount() {
        return this.axios.delete('account')
    }

    referral() {
        return this.axios.get('referral')
    }

    createReferral() {
        return this.axios.post('referral')
    }

    feedback(payload) {
        return this.axios.post('feedback', payload, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
    }
}
export default new Auth()
