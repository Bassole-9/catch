import router from "@/router/router.js"

export function authGuard(to){
    let token = localStorage.getItem("token")
    if(token){
        return true
    }
    router.push("/login")
}