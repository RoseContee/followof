import axios from 'axios'
import interceptors from '../interceptors/user'
import { root_dir } from '../../../config'

const baseURL = `${root_dir}/api`

class Home {
    constructor() {
        this.axios = axios.create({
            baseURL: baseURL
        })
        this.axios.interceptors.request.use(interceptors.requestInterceptor)
    }

    country() {
        return this.axios.get('country')
    }

    settings() {
        return this.axios.get('settings')
    }

    track(payload) {
        return this.axios.post('tracking', payload)
    }

    contact(payload) {
        return this.axios.post('contact', payload)
    }
}
const home = new Home()
export default home
