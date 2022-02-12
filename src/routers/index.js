
import homeRouter from "@/views/home/router"
import loginRouter from "@/views/login/router"


let routers = [];

function concat(router){
    routers = routers.concat(router);
}


concat(homeRouter)
concat(loginRouter)

export default routers;


