import { createApp } from 'vue'
import './styles/main.scss'
import 'animate.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import * as bootstrap from 'bootstrap/dist/js/bootstrap.bundle.min.js'
window.bootstrap = bootstrap
import App from './App.vue'

import { i18n } from './i18n'

const app = createApp(App)
app.use(i18n)
app.mount('#app')
