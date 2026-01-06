import './assets/main.css'
import 'font-awesome/css/font-awesome.css';


import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router'
import store from './store'

///importation du router pour les route et le store pour les donnnee reactif de mon applications
createApp(App).use(store).use(router).mount('#app')


//mon fichier main.js permet de faire sortir mon travail du dossier src pour le déposer dans mon fichier Html principales