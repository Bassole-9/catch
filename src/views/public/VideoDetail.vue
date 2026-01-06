<template>
    <div class="cadre">
        <iframe :src="videoUrl" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="video"></iframe>
        <!-- Affichage du titre de la vidéo si disponible -->
    </div>
</template>


<script>
export default {
    name: "VideoDetail", 
    data() {
        return {
            videoInfo: [] 
        };
    },

    ////4///reception de la video complete de Id injecté dans l'URL pour la lecture final
    computed: {
        videoUrl() {
            return `https://youtube.com/embed/${this.$route.params.id}`;
        }
    },

    ///5///recuperation de information de video complete
    mounted() {
        const videoId = this.$route.params.id;
        const url = `https://youtube138.p.rapidapi.com/video/streaming-data/?id=${videoId}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': 'e52af3395cmshd1141e597f7f26ap1f33a4jsnc97d89a7d8c0',
                'x-rapidapi-host': 'youtube138.p.rapidapi.com'
            }
        };
        fetch(url, options)
            .then(response => response.json())
            .then(data => {
                this.videoInfo = data;  // Stocker les informations de la vidéo
            })
            .catch(error => {
                console.error("Erreur lors du fetch de la vidéo", error);  // Gestion des erreurs
            });
    }
};
</script>

<style>
.cadre {
    position: relative;
    margin: 0 auto 10 auto;
    display:flex;
    justify-content:center;
    flex-direction:column;
    align-items:center;
    height: 35rem;
    margin-top: 5rem;
}
.video{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%; 
    border-radius: 10px;
}
</style>
