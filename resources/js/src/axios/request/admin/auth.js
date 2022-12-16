import axios from 'axios'
import interceptors from '../../interceptors/admin'
import { adminBaseURL as baseURL } from '../config'

class Auth {
    constructor() {
        this.axios = axios.create({
            baseURL: baseURL,
            headers: { guard: 'auth:admin' }
        })
        this.axios.interceptors.request.use(interceptors.requestInterceptor, interceptors.requestRejectedInterceptor)
        this.axios.interceptors.response.use(interceptors.responseInterceptor, interceptors.responseRejectedInterceptor)
    }

    users() {
        return this.axios.get('users')
    }

    fetchUser(id) {
        return this.axios.get(`users/${id}`)
    }

    updateUser(id, payload) {
        return this.axios.put(`users/${id}`, payload)
    }

    subs() {
        return this.axios.get('subs')
    }

    faqs() {
        return this.axios.get('faqs')
    }

    addFaq(payload) {
        return this.axios.post('faqs', payload)
    }

    editFaq(id, payload) {
        return this.axios.put(`faqs/${id}`, payload)
    }

    deleteFaq(id) {
        return this.axios.delete(`faqs/${id}`)
    }

    saveFaqOrder(payload) {
        return this.axios.post(`faqs/order`, payload)
    }

    feedbacks() {
        return this.axios.get('feedbacks')
    }

    unReadFeedback() {
        return this.axios.get('feedbacks/un-reads')
    }

    markAsReadFeedback() {
        return this.axios.post('feedbacks/read')
    }

    referrals() {
        return this.axios.get('referrals')
    }

    savePrices(payload) {
        return this.axios.put('referrals/prices', payload)
    }

    addOffer(payload) {
        return this.axios.post('referrals', payload)
    }

    updateOffer(id, payload) {
        return this.axios.put(`referrals/${id}`, payload)
    }

    deleteOffer(id) {
        return this.axios.delete(`referrals/${id}`)
    }

    withdrawals() {
        return this.axios.get('withdrawals')
    }

    fetchWithdrawal(id) {
        return this.axios.get(`withdrawals/${id}`)
    }

    updateWithdrawal(id, payload) {
        return this.axios.put(`withdrawals/${id}`, payload)
    }

    settings() {
        return this.axios.get('settings')
    }

    saveSetting(payload) {
        return this.axios.post('settings', payload)
    }

    updatePassword(payload) {
        return this.axios.post('password', payload)
    }

    logs() {
        return this.axios.get('logs')
    }
}
export default new Auth()
