<template>
    <div>
        <h1>entrainement de consommation</h1>
        <h2>envoyer vers la base de donnée</h2>
        <form @submit.prevent="valider">
            <div>
                <label>nom</label>
                <input type="text" placeholder="entrez votre nom" v-model="user.nom"/>
            </div>
            <div>
                <label>Prenom</label>
                <input type="text" placeholder="entrez votre nom" v-model="user.prenom"/>
            </div>
            <div>
                <label>Email</label>
                <input type="email" placeholder="entrez votre nom" v-model="user.email"/>
            </div>
            <div>
                <label>password</label>
                <input type="password" placeholder="entrez votre nom" v-model="user.motDePasse"/>
            </div>
            <button type="submit">toliba validation</button>
        </form>
        <div>
            <p>recuperation des donnee pour afficher sur le site</p>
            <div v-for="(ele,id) in recuperations" :key="ele.id">
                <div>{{ele.nom}}</div>

            </div>
        </div>
    </div>
</template>
<script>
import {accountService} from "@/_services"


export default{
    name:"Entrainement",
    data(){
        return{
            user:{
                nom : '',
                prenom: '',
                email:'',
                motDePasse:''
            },
            recuperations:[]
        }
    },
    ///pour envoyer les information vers la BD tu utilise methods
    methods:{
        valider(){
            accountService.login(this.user)
            .then(res => {
                accountService.saveToken(res.data.acces_token)
                this.$router.push("/")
            })
            .catch(err => console.log(err))
        }
    },
    ///recuperer les donnee venant d'un API par url et optio  que l'Api te donne
    mounted(){
        const url = 'https://instagram-statistics-api.p.rapidapi.com/community?url=https%3A%2F%2Fwww.instagram.com%2Ftherock%2F';
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': 'e52af3395cmshd1141e597f7f26ap1f33a4jsnc97d89a7d8c0',
                'x-rapidapi-host': 'instagram-statistics-api.p.rapidapi.com'
            }
        };
        fetch(url,options)
            .then(response => response.json())
            .then(data =>{
                console.log(data);
                this.recuperations = data
            })
            .catch(err=>{
                console.log(err);
            })
    }
}

</script>
<style>

</style>