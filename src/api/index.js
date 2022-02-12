import Vue from 'vue'
const axios = Vue.prototype.$axios;
axios.defaults.baseURL='http://localhost:8081'

export const register = (data)=>{
    return axios.post('/register',data);
}