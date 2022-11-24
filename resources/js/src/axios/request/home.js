import axios from 'axios'

const baseURL = 'api'

class Home {
    constructor() {
        this.axios = axios.create({
            defaultInterceptors: true,
            baseURL: baseURL
        })
    }

    faqs() {
        return this.axios.get('faqs')
    }
}
const home = new Home()
export default home
