module.exports = {
    devServer: {
      proxy: {
        '/api': {
          target: 'https://v3.football.api-sports.io', // Remplace par l'URL de ton API
          changeOrigin: true, // Permet de changer l'origine de la requête
          secure: false, // Si tu utilises une API en HTTP ou avec un certificat SSL invalide, mettre à `false`
          pathRewrite: {
            '^/api': '', // Supprime '/api' de l'URL avant d'envoyer la requête
          },
        },
      },
    },
  };
  