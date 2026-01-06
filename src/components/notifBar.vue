<template>
    <div id="notif_ctn" v-if="getNotif">
        <span id="notif_close" @click="close">X</span>
        <p id="noti_text">{{getNotifMessage}}</p>
    </div>
</template>

<script>
import {mapGetters,mapMutations} from "vuex"

    export default {
        name : "NotifBar",
        //permet d'envoyer des donnee au parametre de ma mutations pour la modifications de mon state a l'aide d'une function
        methods:{
            //ciblé la mutation que je veux modifier avec ...mapMutation(['nom de la mutations'])
            ...mapMutations(['closeNotif']),
            close(){
                this.closeNotif(false)
            }
        },
        ///permet de recuperer les donnees de mon store a distance pour integré dans mon tamplates
        computed:{
            ...mapGetters(['getNotif','getNotifMessage'])
        }
    }
</script>
<style>
    #notif_ctn{
        width:230px;
        height:60px;
        background-color:red;
        position:absolute;
        top:40px;
        right:15px;
        color:#ffffff;
        padding:1rem
    }

    #notif_close{
        position : absolute;
        top:5px;
        right:5px;
        font-size:8px;
        height:10px;
        width:10px;
        border:2px solid white;
        border-radius:10px;
        line-height:10px;
        text-align:center;
        cursor:pointer;
    }
    #nootif_text{
        text-align:left;
        padding-left:10px;
    }
</style>