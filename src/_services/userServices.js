//import les modules necessaire
import Axios from "./caller.service";


//recuperer les utilisateurs
let getAllusers =()=>{
    return Axios.get('/users')
}

//recupere un utilisateur par son id
let getUSer =(uid)=>{
    return Axios.get('/users/'+uid)
}

//modifier un utilsateur par son id
let updateUser =(user)=>{
    return Axios.patch('/users/'+user.id,user)
}

//cree un utilisateur
let createUser =(user)=>{
    return Axios.put('/users',user)
}

//supprimer un utilisateur
let deleteUser=(uid)=>{
    return Axios.delete('/users',+uid)
}


export const userService = {
    getAllusers,
    getUSer,
    updateUser,
    createUser,
    deleteUser
}