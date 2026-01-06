<template>
    <div class="cadreConnexion">
        <h1>Connexion</h1>
        <form @submit.prevent="login" class="infoUtilisateur">
            <div class="cadre-label">
                <label>Email</label>
                <input type="text" placeholder="entrez votre email" v-model="user.email"/>
            </div>
            <div class="cadre-label">
                <label>Mot de passe</label>
                <input type="password" placeholder="entrez votre mot de passe" v-model="user.password"/>
            </div>
            
            <div class="btn1-cadre">
                <button  type="submit" class="btn1">se connecté</button>
            </div>
        </form>
    </div>
</template>
<script>
import {accountService} from "@/_services"


export default { 
    name:"Login",

    data(){
        return{
            user:{
                email:'',
                password:''
            }
        }
    },
    methods:{
        login(){
            accountService.login(this.user)
            .then(res => {
                console.log(res)
                accountService.saveToken(res.data.access_token)
                this.$router.push('admin/dashbord')
            })
            .catch(err =>console.log(err))
            // fetch('http://localhost:8888/auth/login',{
            //     header:{
            //         'accapt':'application/json',
            //         'content-type':'application/json'
            //     },
            //     method : 'POST',
            //     body : JSON.stringify(this.user)
            // })
            // .then(response => response.json())
            // .then(data => {
            //     console.log(data)
            //     localStorage.setItem('token',data.token)
            //     this.$route.push('admin/dashbord')
            // })
            // .catch(err => console.log(err))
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
