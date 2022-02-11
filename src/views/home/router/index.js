
const routers=
    [
        {
            path: '/',
            name:'主页',
            redirect:"/home",
            display:false
        },
        {
            path: '/home',
            name:'主页',
            icon:'el-icon-house',
            component: ()=>import('@/views/home/page/home'),
            children:[

                {
                    path:"/home/message",
                    name:'消息',
                    component: ()=>import('@/views/home/page/message'),
                    display:true,
                    icon:'el-icon-message'
                },
                {
                  path:"/home/timeline",
                  name:'时间线',
                  component:()=>import('@/views/home/page/timeline'),
                  display: true,
                  icon: 'el-icon-timer'
                }
            ],
            display: true
        }
    ]
export default routers
