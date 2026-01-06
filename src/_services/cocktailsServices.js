//import les modules necessaire
import Axios from "./caller.service";


//recuperer les utilisateurs
let getAllcocktails =()=>{
    return Axios.get('/cocktails')
}

//recupere un utilisateur par son id
let getCocktail =(cid)=>{
    return Axios.get('/Cocktails/'+cid)
}

//modifier un utilsateur par son id
let updateCocktail =(Cocktail)=>{
    return Axios.patch('/Cocktails/'+Cocktail.id,Cocktail)
}

//cree un utilisateur
let createCocktail =(Cocktail)=>{
    return Axios.put('/Cocktails',Cocktail)
}

//supprimer un utilisateur
let deleteCocktail=(id)=>{
    return Axios.delete('/Cocktails',+uid)
}


export const Cocktailservice = {
    getAllcocktails,
    getCocktail,
    updateCocktail,
    createCocktail,
    deleteCocktail
}