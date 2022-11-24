import { createStore } from 'vuex'
import user from './user'
import faqs from './faqs'

const store = createStore({
    modules: {
        user: user,
        faqs: faqs
    }
})

export default store
