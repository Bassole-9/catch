<template>
    <div class="espaceGlis">
        <h1>modifier utilisateur</h1>
        <form @submit.prevent="edit" class="cadreAjout">
            <input type="text" id="user_name" placeholder="entrez votre email" v-model="user.id" hidden/>
            <div class="cadre-label">
                <label for="user_name">Nom</label>
                <input type="text" id="user_name" placeholder="entrez votre email" v-model="user.nom"/>
            </div>
            <div class="cadre-label">
                <label for="user_prenom">Prenom</label>
                <input type="text" id="user_prenom" placeholder="entrez votre email" v-model="user.prenom"/>
            </div>
            <div class="cadre-label">
                <label for="user_pseudo">pseudo</label>
                <input type="text" id="user_pseudo" placeholder="entrez votre email" v-model="user.pseudo"/>
            </div>
            <div class="cadre-label">
                <label for="user_email">Email</label>
                <input type="text" id="user_email" placeholder="entrez votre email" v-model="user.email"/>
            </div>
            <div class="btn1-cadre">
                <button type="submit" class="btn1">modifier l'utilisateur</button>
            </div>
        </form>
    </div>
</template>
<script>
import {userService } from "@/_services"
    export default {
        name :"UserEdit",
        props:['id'],
        data(){
            return {
                user:{}
            }
        },
        methods:{
            //envoie a l'api pour modification
            edit(){
                userService.updateUser(this.user)
                .then(res=> this.$router.push({name:'uListe'}))
                .catch(err=> console.log(err))
            }
        },
        mounted(){
            //recuperation a l'affichage de l'utilisateur
            userService.getUSer(this.id)
            .then(res =>{
                this.user = res.data.data
            })
            .catch(err => console.log(err))
        }
    }
</script>
<style>

</style>