import axios from 'axios'
import interceptors from '../../interceptors/admin'
import { baseURL } from './config'

class Auth {
    constructor() {
        this.axios = axios.create({
            baseURL: baseURL,
            headers: { guard: 'auth:admin' }
        })
        this.axios.interceptors.request.use(interceptors.requestInterceptor, interceptors.requestRejectedInterceptor)
        this.axios.interceptors.response.use(interceptors.responseInterceptor, interceptors.responseRejectedInterceptor)
    }
}
export default new Auth()
