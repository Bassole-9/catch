import { createRouter } from "vue-router"
import { createWebHistory } from "vue-router"
import Login from "@/views/auth/login.vue"
import Register from "@/views/auth/register.vue"


//importations de mes differents dossier qui contiennnent mes pages webs
import * as Public from "@/views/public"
import * as Admin from "@/views/admin"
import {authGuard} from "@/_helpers/auth-guard.js"



const routes = [
    {
        path:"/",
        name:"public",
        component: Public.PublicLayout,
        children:[
            {path:"/", name:"Home", component: Public.HomeField},
            {path:"/Live", name:"Live", component: Public.Match},
            {path:"/meteo", name:"meteo", component: Public.Mete},
            {path:"/video/:id",name:"video",component: Public.VideoDetail},
        ]
    },
    {
        path:"/admin",
        name:"admin",
        component:Admin.AdminLayout,
        children:[
            {path:"dashbord",name:"dashbord",component: Admin.Dashbord},
            {path:"user/index",name:"uList",component: Admin.UserIndex},
            //filtre les parametre en nombre decimale dans url avec (\\d+) et pros:true
            {path:"user/edit/:id(\\d+)",name:"uEdit", component: Admin.UserEdit, props:true},
            {path:"user/add",component: Admin.UserAdd},

            {path:"cocktails/index",name:"cList",component: Admin.CocktailIndex},
            {path:"cocktails/edit/:id(\\d+)?",name:"cEdit",component: Admin.CocktailsEdit,props:true},
            {path:"/:pathMatch(.*)*",redirect:"/admin/dashbord"}
        ]
    }, 
    //blocker acces si le token existe pas pour les page unique avec beforeEnter
    {path:"/login",name:"Login",component:Login},
    
    {path:"/register",name:"Register",component:Register},
    {   
        path:"/contact",
        name:"contact",
        component: Public.Contact,
    },
    {
        path:"/entraine",
        name:"entraine",
        component: Public.Entrainement
    },
    {
        path:"/:pathMatch(.*)*",
        redirect:"/"
    },
    
]
const router = createRouter({
    history : createWebHistory(),
    routes
})


//verifier si le token esrt valid valide 
router.beforeEach((to,from,next)=>{
    if(to.matched[0].name == "admin"){
       authGuard()
    }
    next()

});


export default router


//le dossier router permet de tracer les routes de mon applications a parti de l'url qui est le jumeaux des differents layout de mon dossiers views
//si tu veux manipuler le corps de mon application a parti de l'url ou de la navBar tu utilise les children dans les routes 
//si tu veux une page sans layout : tu utilise ton fichier vue.js direct dans la clé component