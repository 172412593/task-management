
export default[
    {
        path:'/register',
        name:'注册',
        component:()=>import("@/views/login/page/Register")
    },
    {
        path:'/login',
        name:'登陆',
        component:()=>import("@/views/login/page/Login.vue")
    }

]