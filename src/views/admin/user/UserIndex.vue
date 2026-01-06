<template>
    <div>
        Liste des Utilisateur ({{comptage}})
        <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>Nom</th>
                    <th>Prenom</th>
                    <th>Email</th>
                    <th>Creation</th>
                </tr>
            </thead>
            <tbody>
                <!-- maper un tableaux -->
               <tr v-for="(user, index) in users" :key="user.id">
                    <td><span class="suppr" @click="del(index)">x</span></td>
                    <td>{{user.id}}</td>
                    <td class="edit" @click="goEdit(user.id)">{{user.Nom}}</td>
                    <td>{{user.prenom}}</td>
                    <td>{{user.email}}</td>
                    <td>{{user.createdAt}}</td>
               </tr>
            </tbody>
        </table>
    </div>
</template>
<script>
import {userService} from "@/_services"

    export default {
        name :"UserIndex",
        //stoker les donner pour pouvoir utiliser
        data(){
            return {
                users :[]
            }
        },
        methods: {
            goEdith(uid){
                this.$router.push({name:'uEdit',params:{id:uid}})
            },
            //suppression utilisateur du dom
            del(index){
                userService.deleteUser(this.users[index].id)
                .then(res => this.users.splice(index, 1))
                .catch(err => console.log(err))
            }
        },
        //donnee venant d'un api
        mounted(){
            userService.getAllusers()
            .then(res => {
                console.log(res.data.data)
                this.users = res.data.data
            })
            .catch(err => console.log(err))
        },
        //mecanique d'affichage : compter un tableaux et formatage des dates : il evite les mecanique dans le template
        computed :{
            comptage(){
                return (this.users.length == 0) ? 'il y en a aucuns utilisateurs' : `il y en a ${this.users.length} utilisateurs`
            },
            dateFormat(){
                return this.users.map(u=>u.createdAt.split('-').reverse().join('/'))
            }
        }
    }
</script>
<style>
.edit{
    cursor:"pointer"
}

.suppr{
    cursor:pointer;
    border:1px solid red;
    padding:3px;
    background-color:red
}
table{
    border:1px solid black
}

</style>