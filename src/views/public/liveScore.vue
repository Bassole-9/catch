<template>
  <div>
    <h1>Scores en direct</h1>
    <ul>
      <li v-for="score in scores.events" :key="score.id">
        <span class="red" v-if="score.timeElapsed">
          {{ score.timeElapsed }}
          <span class="blinking-apostrophe">'</span> <!-- Apostrophe clignotant -->
        </span>
        {{ score.homeTeam.name }} - {{ score.awayTeam.name }} : 
        <span class="red">{{ score.homeScore.current }} - {{ score.awayScore.current }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      scores: { events: [] }, // Pour stocker les scores récupérés depuis l'API
    };
  },
  mounted() {
    this.fetchLiveScores();
  },
  methods: {
    // Fonction pour récupérer les scores en direct
    async fetchLiveScores() {
      try {
        const response = await axios.get('http://localhost:5000/live-scores');
        console.log(response.data); // Vérifier la réponse complète de l'API
        this.scores = response.data; // Enregistrez les scores dans l'état du composant
        // Calcul de la durée écoulée en minutes pour chaque événement
        this.scores.events.forEach((event) => {
          event.timeElapsed = this.calculateTimeElapsed(event.time.currentPeriodStartTimestamp); // Ajouter la durée écoulée
        });
      } catch (error) {
        console.error('Erreur lors de la récupération des scores:', error);
      }
    },

    // Fonction pour calculer la durée écoulée en minutes à partir du timestamp du match
    calculateTimeElapsed(timestamp) {
      console.log("Timestamp du match:", timestamp); // Ajout pour afficher le timestamp
      const currentTime = Math.floor(Date.now() / 1000); // Timestamp actuel en secondes
      let elapsedTime = currentTime - timestamp; // Temps écoulé en secondes

      // Vérifier que le timestamp est valide et non négatif
      if (elapsedTime >= 0) {
        const elapsedTimeInMinutes = Math.floor(elapsedTime / 60); // Convertir en minutes entières
        console.log("Durée écoulée en minutes:", elapsedTimeInMinutes); // Ajouter pour vérifier la durée
        return elapsedTimeInMinutes;
      } else {
        console.warn("Timestamp invalide, durée écoulée impossible de calculer");
        return 'Impossible de calculer la durée'; // Retourner un message si le temps écoulé est négatif
      }
    },
  },
};
</script>

<style scoped>
/* Ajoutez vos styles ici */
ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin: 10px 0;
}

span {
  font-style: italic;
  color: #555;
}

.blinking-apostrophe {
  font-size: 20px;
  color: #ff0000; /* Rouge pour attirer l'attention */
  animation: blink 2s step-start infinite; /* Animation pour faire clignoter l'apostrophe */
}

.red{
  color :red
}

@keyframes blink {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
