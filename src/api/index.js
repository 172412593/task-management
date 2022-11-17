import Vue from 'vue'
const axios = Vue.prototype.$axios;
axios.defaults.baseURL='http://localhost:8080'

export const register = (data)=>{
    return axios.post('/register',data);
}

export const getTasks = (pageIndex, pageSize) => {
    return axios.get('/api/task',{params:{pageIndex,pageSize}});
}

export const getTaskDetail =  (taskId) =>{
    return axios.get(`/api/task/${taskId}`)
}

export const updateTask = (id,task)=>{
    return axios.put(`/api/task/${id}`,task)
}

export const createTask = (param) => {
    return axios.post('/api/task',param)
}