// backend/server.js

const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config(); // Permet d'utiliser les variables d'environnement

// Initialisation de l'application Express
const app = express();
const PORT = 5000;

// Configurer CORS pour autoriser les requêtes provenant du frontend
app.use(cors());

// Endpoint pour récupérer les scores en direct
app.get('/live-scores', async (req, res) => {
  try {
    // URL de l'API externe
    const apiUrl = 'https://sportapi7.p.rapidapi.com/api/v1/sport/football/events/live';

    // Récupérer la clé API depuis les variables d'environnement
    const apiKey = process.env.RAPIDAPI_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Clé API manquante. Veuillez vérifier votre configuration.' });
    }

    // Configurer les options de la requête API
    const options = {
      method: 'GET',
      headers: {
        'X-RapidAPI-Host': 'sportapi7.p.rapidapi.com',
        'X-RapidAPI-Key': apiKey,  // Utilisation de la clé API depuis les variables d'environnement
      },
    };

    // Effectuer la requête API avec axios
    const response = await axios(apiUrl, options);
    console.log('Réponse de l\'API externe:', response.data); // Afficher la réponse de l'API pour le débogage

    // Vérifier la présence de données dans la réponse
    if (response.data && response.data.response) {
      res.json(response.data.response); // Retourner les données sous forme de JSON
    } else {
      res.status(404).json({ message: 'Aucun score en direct trouvé.' });
    }
  } catch (error) {
    // Afficher l'erreur détaillée dans les logs pour le débogage
    console.error('Erreur lors de la récupération des scores:', error.response ? error.response.data : error.message);

    // Répondre avec un message d'erreur approprié
    res.status(500).json({ message: 'Erreur lors de la récupération des scores.', error: error.message });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Backend en écoute sur le port ${PORT}`);
});
