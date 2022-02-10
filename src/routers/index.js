
import homeRouter from "@/views/home/router"



let routers = [];

function concat(router){
    routers = routers.concat(router);
}


concat(homeRouter)

export default routers;


