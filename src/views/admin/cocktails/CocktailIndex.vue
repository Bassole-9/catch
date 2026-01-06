<template>
    <div>
        Liste des Cocktails ({{comptage}})
        <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>Nom</th>
                    <th>Description</th>
                    <th>Recette</th>
                    <th>creation</th>
                </tr>
            </thead>
            <tbody>
                <!-- maper un tableaux -->
               <tr v-for="(cocktail, index) in cocktails" :key="cocktail.id">
                    <td><span class="suppr" @click="del(index)">x</span></td>
                    <td>{{cocktail.id}}</td>
                    <td class="edit" @click="goEdit(cocktail.id)">{{cocktail.Nom}}</td>
                    <td>{{cocktail.recette}}</td>
                    <td>{{cocktail.description}}</td>
                    <td>{{cocktail.createdAt}}</td>
               </tr>
            </tbody>
        </table>
    </div>
</template>
<script>
import {Cocktailservice} from "@/_services"
    export default {
        name :"CocktailsIndex",
        data(){
            return {
                cocktails :[]
            }
        },
        methods: {
            goEdith(uid){
                this.$router.push({name:'cEdit',params:{id:uid}})
            },
            //suppression utilisateur du dom
            del(index){
                Cocktailservice.deleteCocktail(this.cocktails[index].id)
                .then(res => this.cocktails.splice(index, 1))
                .catch(err => console.log(err))
            }
        },
        //donnee venant d'un api
        mounted(){
            Cocktailservice.getAllcocktails()
            .then(res => {
                this.cocktails = res.data.data
            })
            .catch(err => console.log(err))
        },
        //mecanique d'affichage : compter un tableaux et formatage des dates : il evite les mecanique dans le template
        computed :{
            comptage(){
                return (this.cocktails.length == 0) ? 'il y en a aucuns cocktails' : `il y en a ${this.cocktails.length} cocktails`
            },
            dateFormat(){
                return this.cocktails.map(c => c.createdAt.split('-').reverse().join('/'))
            }
        }
    }
</script>
<style>

</style>