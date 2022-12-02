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

createApp(App)
    .use(router)
    .use(store)
    .use(VueClipboard, {
        autoSetContainer: true,
        appendToBody: true,
    })
    .component('ag-grid-vue', AgGridVue)
    .component('font-awesome-icon', FontAwesomeIcon)
    .component('loading-view', LoadingView)
    .mount('#app')

import 'bootstrap/dist/css/bootstrap.min.css'
import '@ag-grid-community/core/dist/styles/ag-grid.scss'
import '@ag-grid-community/core/dist/styles/ag-theme-alpine.css'
