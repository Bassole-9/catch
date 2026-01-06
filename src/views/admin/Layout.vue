<template>
    <div class="layou">
            <HeaderAdmin/>
            <div class="flexSide">
                <SideBar/>
                <RouterView/>
            </div>
            
    </div>
</template>
<script>
import HeaderAdmin from "@/components/HeaderAdmin.vue"
import SideBar from "@/components/sideBar.vue"
    export default {
        name :"AdminLayout",
        components:{
            HeaderAdmin,
            SideBar
        }
    }
</script>
<style>
    .flexSide{
        display:flex;
    }
</style>


 <!-- AdminLayout c'est la page par defaut de mon application coté admin
  layout c'est la tete(importation du composant header), le corps(routerviews : qui sont les fichier vue.js de mon dossier public) , et la bar lateral (importation du composant sideBar) de mon application -->