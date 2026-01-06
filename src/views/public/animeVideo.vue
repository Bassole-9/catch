<template>
    <div>
        <!-- ///(2)///maper sur le tableaux qui a les données pour afficher sur mon appli -->
        <div v-for="ele in videos" :key="ele.id">
            <!-- ///(3)///rendre le map cliquable avec RouterLink pour envoyer id dans une autre page -->
            <RouterLink :to="`video/${ele.videoId}`">
                <h3>{{ele.title}}</h3>
                <h3>RTL4</h3>
                <p>
                    {{ele.stats.views}} vues -
                    {{ ele.publishedTimeText }}
                </p>
            </RouterLink>
        </div>
    </div>
</template>
<script>
    export default {
        name : "AnimeVideo",
        data(){
            return{
                videos : []
            }
        },
        
        ///(1)///recuperation des donnée de l'API et stockage dans mon tableau vide
        mounted(){
            const url = 'https://youtube138.p.rapidapi.com/channel/videos/?id=UCJ5v_MCY6GNUBTO8-D3XoAg&filter=videos_latest&hl=en&gl=US';
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': 'e52af3395cmshd1141e597f7f26ap1f33a4jsnc97d89a7d8c0',
                'x-rapidapi-host': 'youtube138.p.rapidapi.com'
            }
        };
            fetch(url,options)
            .then(res => res.json())
            .then(data =>{
                this.videos = data.contents
            })
            .catch(err => console.log(err))
        }

    }

</script>
<style>

</style>