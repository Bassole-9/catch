import {createStore } from "vuex"

export default createStore({
    ////state donnee static a manipuler dans mon applications 
    state:{
        bassole : [
            {id:0,name : "bassole"},
            {id:1,name : "arnaud"},
            {id:2,name : "franck"},
            {id:3,name : "olivier"},
        ],
        notifDisplay : false,
        notifMessage : ''
    },
    //getter permet de recupere les donnees dans le state pour transfere dans le mapGetters qui est dans les composants pour l'affichage sur ma page 
    getters:{
        //identtifier l'element du state avec index 
        getBassole(state){
            return state.bassole[0].name
        },
        //identifier l'elements du state avec id 
        getArnaud : (state)=>(id) =>{
            return state.bassole[id].name
        },
        getFranck(state){
            return state.bassole[2].name
        },
        getOlivier(state){
            return state.bassole[3].name
        },

        //recupere les notification dans mon state
        getNotif : (state)=>{
            return state.notifDisplay
        },
        //recupere les messages dans mon state
        getNotifMessage : (state)=>{
            return state.notifMessage
        }
    },

    //mutations permet de modifier les variables qui sont dans notre state  a l'aide de mapMutations
    mutations:{
        changeBassole(state,payload){
            state.bassole[0].name = payload.name
        },
        closeNotif(state,payload){
            state.notifDisplay = payload.d
            state.notifMessage = payload.mess
        }
    },
    //action pour tous ce qui est asynchrone : les apel Api fetch
    actions:{
        modify(context,payload){
            //modify({commit},payload)
            console.log(context)
            context.commit('changeBassole',{name : payload.name})
            //commit('changeBassole',{name : payload.name})
        }

    },
    modules:{

    }
})

// le store contient les données static de mon application 