import Vue from 'vue'
import App from './App.vue'
import routes from './routers'
import VueRouter from 'vue-router'
import {useElementUI} from "@/ui/elment";
import axios from 'axios'
import VueQuillEditor from 'vue-quill-editor'
// require styles 导入富文本编辑器对应的样式
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'
Vue.use(VueQuillEditor, /* { default global options } */)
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
