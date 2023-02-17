import axios from 'axios'
import interceptors from '../../interceptors/user'
import { userBaseURL as baseURL } from '../config'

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

    udpateSub(payload) {
        return this.axios.put('subs', payload)
    }

    saveProfile(payload) {
        return this.axios.post('profile', payload)
    }

    settings() {
        return this.axios.get('settings')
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

    addBank(payload) {
        return this.axios.post('bank', payload)
    }

    updateBank(payload) {
        return this.axios.put('bank', payload)
    }

    deleteBank() {
        return this.axios.delete('bank')
    }

    referral() {
        return this.axios.get('referral')
    }

    createReferral(payload) {
        return this.axios.post('referral', payload)
    }

    updateReferral(payload) {
        return this.axios.put('referral', payload)
    }

    deleteReferral(payload) {
        return this.axios.delete(`referral`, {
            data: payload
        })
    }

    requestWithdraw(payload) {
        return this.axios.post('withdraw', payload)
    }

    feedback(payload) {
        return this.axios.post('feedback', payload)
    }

    plans() {
        return this.axios.get('plans')
    }

    subscription(payload) {
        return this.axios.post('subscription', payload)
    }

    upgrade(payload) {
        return this.axios.post('upgrade', payload)
    }

    cancelSubscription() {
        return this.axios.delete('subscription/cancel')
    }

    pendingPayment() {
        return this.axios.get('pending-payment');
    }

    cancelPendingPayment() {
        return this.axios.delete('cancel-pending-payment')
    }
}
export default new Auth()
