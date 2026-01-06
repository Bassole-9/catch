// Importer les modules nécessaires
import axios from "axios";
import { accountService } from "./account.service";
import router from "@/router/router";
import store from "@/store";

// Créer une instance Axios avec la baseURL
const Axios = axios.create({
    baseURL: "http://flp-api.francecentral.cloudapp.azure.com"
});

// Intercepteur de requêtes pour ajouter l'en-tête Authorization si l'utilisateur est connecté
Axios.interceptors.request.use(
    async (request) => {
        // S'assurer que isLogged() est attendu s'il s'agit d'une fonction asynchrone
        if (await accountService.isLogged()) {
            const token = accountService.getToken();
            // S'assurer qu'il y a un espace après "Bearer"
            request.headers.Authorization = `Bearer ${token}`;
        }
        return request;
    },
    (error) => {
        // Gérer les erreurs de requêtes
        return Promise.reject(error);
    }
);

// Intercepteur de réponses pour gérer l'expiration du token et d'autres erreurs
Axios.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Gérer les erreurs réseau ou l'absence de réponse
        if (!error.response) {
            // Pas de réponse (problème réseau)
            store.commit("closeNotif", { d: true, mess: error.message });
            return Promise.reject(error);
        } else {
            // Gérer l'erreur 401 (non autorisé - session expirée, etc.)
            if (error.response.status === 401) {
                accountService.logout();
                router.push("/login");
            } else {
                // Gérer d'autres erreurs et afficher le message d'erreur
                store.commit("closeNotif", { d: true, mess: error.response.data.message });
            }
            return Promise.reject(error);
        }
    }
);

export default Axios;
