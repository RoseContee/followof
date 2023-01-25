import { createApp } from 'vue'
import router from './src/router'
import store from './src/store'
import App from './views/app'

import { AgGridVue } from '@ag-grid-community/vue3'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import LoadingView from './views/partials/loading'

library.add(fas, far, fab)

import 'bootstrap'

import VueClipboard from 'vue3-clipboard'
import VueRecaptcha from 'vue3-recaptcha-v2'

createApp(App)
    .use(router)
    .use(store)
    .use(VueClipboard, {
        autoSetContainer: true,
        appendToBody: true,
    })
    .use(VueRecaptcha, {
        siteKey: '6LdlPNgjAAAAAHPRI3Phnc71kuPrYf0lKvneQbew'
    })
    .component('ag-grid-vue', AgGridVue)
    .component('font-awesome-icon', FontAwesomeIcon)
    .component('loading-view', LoadingView)
    .mount('#app')
