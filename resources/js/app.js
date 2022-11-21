import { createApp } from 'vue'
import router from './src/router'
import App from './views/app'


import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

import('bootstrap')
import 'bootstrap/dist/css/bootstrap.min.css'


let app = createApp(App)
app.use(router)
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount('#app')

app.config.globalProperties.$env = {
    root: 'http://localhost/followof'
}
