import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from '@/view/popup.vue'

import Spinner from '@/view/component/spinner.vue'


import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)


import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@/assets/css/popup.css'


const router = createRouter({
    history: createWebHashHistory(),
    routes: [{
        path: '/',
        name: 'login',
        component: () => import('../view/pages/login')
    }, {
        path: '/signup',
        name: 'signup',
        component: () => import('../view/pages/signup')
    }, {
        path: '/home',
        name: 'home',
        component: () => import('../view/pages/home')
    }]
})


createApp(App)
    .use(router)
    .component('spinner', Spinner)
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount('#app')
