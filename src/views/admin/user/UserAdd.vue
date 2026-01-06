<template>
    <div class="espaceGlis">
        <h1>Creation d'utilisateur</h1>

        <p v-if="errors.length">
            <b>Merci de bien pouvoir corriger les erreurs</b>
            
        </p>

        <form @submit.prevent="ajout" class="cadreAjout">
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
            <div class="cadre-label">
                <label for="user_email">password</label>
                <input type="text" id="user_email" placeholder="entrez votre email" v-model="user.password"/>
            </div>
            <div class="cadre-label">
                <label for="user_email">verifications</label>
                <input type="text" id="confirme" placeholder="entrez votre email" v-model="user.confirme"/>
            </div>
            
            <div class="btn1-cadre">
                <button type="submit" class="btn1">cree l'utilisateur</button>
            </div>
        </form>
    </div>
</template>
<script>
    import {userService} from "@/_services"

    export default {
        name :"UserAdd",
        data(){
            return{
                user:{
                    nom :'',
                    prenom:'',
                    pseudo:'',
                    email:'',
                    password:''
                },
                confirme:'',
                errors:[]
            }
        },
        methods:{
            ajout(){
                console.log(this.user, this.confirme)

                this.errors = []
                
                if(this.user.password != this.confirme){
                    this.errors.push("le mot de passe n'est pas conforme")
                }

                if(this.user.password.length<6){
                    this.errors.push('le mot de passe doit contenire au moin 6 caractere')
                }

                if(errors.length == 0){
                    userService.createUser(this.user)
                    .then(res => this.$router.push({name:'uList'}))
                    .catch(err => console.log(res))

                }

                return { errors };
            }
        }
    }
</script>
<style>

.cadreAjout{
    background-color:gray;
    padding:2rem;
    border-radius:10px;
    width:30rem;
}

.espaceGlis{
    width:100%;
    display:flex;
    justify-content:center;
    flex-direction:column;
    align-items:center;
    padding:2rem
}

</style>