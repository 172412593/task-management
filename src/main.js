import Vue from 'vue'
import App from './App.vue'
import routes from './routers'
import VueRouter from 'vue-router'
import {useElementUI} from "@/ui/elment";
import axios from 'axios'
Vue.prototype.$axios = axios
useElementUI(Vue)
Vue.config.productionTip = false
Vue.use(VueRouter)
const router = new VueRouter({
  routes // (缩写) 相当于 routes: routes
})
new Vue({
  render: h => h(App),
  router
}).$mount('#app')
