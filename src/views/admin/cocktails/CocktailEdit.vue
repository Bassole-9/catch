<template>
    <div>
        {{ id }}
        <h1>Ajoute un cocktails</h1>
        <form @submit.prevent="ajoutCocktail" class="cadreAjout">
            <input type="text" id="cocktail_name" placeholder="entrez votre email" v-model="cocktails.id" hidden/>

            <div class="cadre-label">
                <label for="cocktails_name">Nom</label>
                <input type="text" id="cocktails_name" placeholder="entrez le nom de votre cocktails" v-model="cocktails.nom"/>
            </div>
            <div class="cadre-label">
                <label for="cocktails_description">Description</label>
                <input type="text" id="cocktails_prenom" placeholder="description du coktails" v-model="cocktails.description"/>
            </div>
            <div class="cadre-label">
                <label for="cocktails_recette">recette</label>
                <input type="text" id="cocktails_pseudo" placeholder="entrez la recette du cocktails" v-model="cocktails.recette"/>
            </div>
            <div class="btn1-cadre">
                <button type="submit" class="btn1">Ajoutez le cocktails</button>
            </div>
        </form>
    </div>
</template>
<script>
    import {Cocktailservice} from "@/_services"
    import {watch} from 'vue'
    export default {
        name :"CocktailsEdit",
        props:['id'],
        data(){
            return{
                cocktails:{
                    user_id:4,
                    nom :"",
                    description:"",
                    recette:"",
                }
            }
        },
        ///watch est une fonction de Vue.js qui permet d'observer les changements dans une donnée réactive (ici, props).
        setup(props){
            console.log(props)
            watch(props,(value,old)=>{
                console.log(value,old)
            })
        },
        mounted(){
                console.log(this.id)
        },
        methods:{
            ajoutCocktail(){
                Cocktailservice.createCocktail(this.cocktails)
                .then(res => this.$router.push({name:'cList'}))
                .catch(err => console.log(err))
            }
        }

    }
</script>
<style>

</style>


