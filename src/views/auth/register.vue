<template>
    <div class="cadreConnexion">
        <h1>Inscription</h1>
        <form @submit.prevent="register" class="infoUtilisateur">
            <div class="cadre-label">
                <label>Nom</label>
                <input type="text" placeholder="entrez votre nom" v-model="user.nom"/>
            </div>
            <div class="cadre-label">
                <label>Prenom</label>
                <input type="text" placeholder="entrez votre prenom" v-model="user.prenom"/>
            </div>
            <div class="cadre-label">
                <label>Email</label>
                <input type="text" placeholder="entrez votre email" v-model="user.email"/>
            </div>
            <div class="cadre-label">
                <label>Mot de passe</label>
                <input type="password" placeholder="entrez votre mot de passe" v-model="user.password">
            </div>
            
            <div class="btn1-cadre">
                <button type="submit" class="btn1">s'inscrire</button>
            </div>
        </form>
    </div>
</template>
<script>
export default { 
    name:"Login",

    data(){
            return{
                user:{
                    nom:"",
                    prenom:"",
                    email:"",
                    password:""
            }
        }
        
    },
    methods:{
       register(){
        console.log("stoper le formulaire")
        console.log(this.user.password)
       }
    }
    
    }
</script>
<style>
.infoUtilisateur{
        display:flex;
        justify-content:center;
        flex-direction:column;
        width:100%;
        margin-top:1rem
    }
    .cadreConnexion{
        margin-top:12rem;
        background-color:gray;
        padding:2rem;
        border-radius:10px;
        width:30rem
    }
    .btn1-cadre{
        margin-top:1rem;
    }

    input{
        border-radius:10px;
        padding:10px;
        margin-top:0.5rem;
        outline:none;
    }
    .btn1{
        padding:0.5rem;
        border-radius:10px;
        cursor:pointer;
        outline:none;
        border:none;
        background-color:black;
        color:white;
    }
    .cadre-label{
        width:100%;
        display:flex;
        justify-content:center;
        flex-direction:column;
        margin-top:1rem
    }
</style>
