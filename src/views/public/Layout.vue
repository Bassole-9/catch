<template>
    <div class="layou">
      <HeaderNavbar />
      <!-- toutes les fichier pages cree sont dans le RouterViews -->
      <RouterView />
      <FooterPublic/>
    </div>
  </template>
  
  <script>
  import HeaderNavbar from "@/components/HeaderNavBAr.vue"; 
  import { mapGetters,mapMutations,mapActions } from 'vuex';
  import FooterPublic from "@/components/Footer.vue";
  
  export default {
    name: "PublicLayout",
    components: {
      HeaderNavbar,
      FooterPublic
    },
    computed: {
      ...mapGetters(['getBassole','getArnaud','getFranck','getOlivier']) 
    },
    methods:{
        //utilisaion du mapMutations pour changer la valeur dans mon tampletee de maniere synchrone
        ...mapMutations(['changeBassole']),
        //utilisaion du mapActions permet d'effectuer des opérations asynchrones avant de modifier l'état.
        ...mapActions(['modify']),


        changer(){
            //commit utiliser pour declencher une mutation
            // this.$store.commit('changeBassole')
            this.changeBassole({name:"tolibaa"})
        },
        action(){
            //dispatch utiliser pour declencher une autre action
            //this.$store.dispatch('modify')
            this.modify({name:"francklin"})
        }
    }
  }
  </script>
  
  <style>

  </style>

  <!-- PublicLayout c'est la page par defaut de mon application coté public
  layout c'est la tete(importation du composant header), le corps(routerviews : qui sont les fichier vue.js de mon dossier public) , et le pied (importation du composant footer) de mon application -->
  