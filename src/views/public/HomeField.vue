<script>
import VideoCard from "../../components/videoCard.vue"

export default {
    components:{
        VideoCard,
    },
    data(){
        /////1///// recuperations de toutes les video de L'API
        return {
            videos : [],
            loading: true, // Affichage du message de chargement
            error: null, // Gestion des erreurs
        }
    },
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
        .then(response => response.json())
        .then(data => {
            console.log(data)  
            console.log(this.videos = data.contents);
            this.loading = false; // Fin du chargement
        })
        .catch((error) => {
        console.error(error);
        this.error = "Erreur lors du chargement des données.";
        this.loading = false;
      });
    }
}
</script>

<template>
    <div class="container">
        <div class="bloc-home1">
            <h1>Streaming CATCH WWE</h1>
        </div>
        <div class="bloc-videoHome">
            <!-- Affichage du message de chargement -->
            <p v-if="loading">Chargement des videos...</p>

            <!-- Affichage de l'erreur s'il y en a une -->
            <p v-if="error">{{ error }}</p>
            <!-- /////2/////maper a double fonction(affiché et cliquable) les video sur un composant pour afficher toutes les videos dans mon appli -->
            <VideoCard v-for="video in videos" :key="video.id" :videoInfo="video" />
        </div>
       
    </div>
</template>
<style>
.container{
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    border:2px solid blue;
    padding:10px;
    border-radius:20px;
    margin:10px;
}

.bloc-home1{
    padding:2rem;
    border-radius:10px;
    background:rgb(66, 66, 82);
    margin-bottom:2rem;
    width: 100%;
    text-align: center;
    color: whitesmoke;
    font-weight: bold;
}
.bloc-videoHome{
    width:100%;
    border:1px solid black;
    border-radius:10px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    padding:10px;
    background-color: gray;
}
.bloc-home2{
    width:100%;
    display:flex;
    justify-content:center;
    padding:1rem;
    margin-top:2rem
}
.bloc_home2{
    width:100%;
    display:flex;
    justify-content:space-between;
    
}
.bloc_home3{
    width:100%;
    display:flex;
    justify-content:center;
}
.btn-home{
    width:100px;
    background:rgba(135, 206, 235, 0.5);
    padding:5px;
    border-radius:10px;
    color:blue;
    cursor:pointer;
    text-align:center
}

.bloc-home3{
width:100%;
display:flex;
justify-content:center;
margin-top:3rem;
}

.cadre-home1{
    width:28%;
    border-radius:10px; 
    padding:10px;
    margin:10px;
    box-shadow:1px 1px 10px
}
.cadre-image-home{
    width:100%;
    height: 200px;
    background:blue;
    border-radius:10px
}
.cadre-descri-home{
    width:100%;
    display:flex;
    justify-content:space-between;
    margin-top:1rem
}
.btn-cadre-home1{
    width:50%;
    background:rgba(150,0,0,0.5);
    text-align:center;
    border-radius:10px;
    margin:1px;
    cursor:pointer
}
.cadre-prix{
    margin-top:1rem;
    color:blue
}

.flex-icone{
    display:flex;
    justify-content:center;
    background:blue;
    border-radius:10px
}


.bar-top{
    width:100%;
    display:flex;
    justify-content:space-between;
    border-top:1px solid black;
    margin-top:1rem;
    padding-top:1rem;
    font-size:10px
}

.description{
    padding-bottom:1rem
}

.btn-more{
    border:1px solid blue;
    border-radius:100px;
    color:blue
}
.bloc-home4{
width:100%;
display:flex;
margin-top:2rem
}
.pop{
    color:blue
}
.bloc-home5{
    width:100%;
    display:flex;
    justify-content:center;
    flex-direction:column;
}
.bloc_home5{
    width:100%;
    display:flex;
    justify-content:space-between;
    margin-top:1rem
}
.carre-home5{
    display:flex;
    justify-content:center;
    align-items:center;
    margin-top:1rem
}
.logoHome{
    height:7.5rem;
    width:7.5rem;
}

.bloc-home6{
    width:100%;
    display:flex;
    justify-content:center;
    margin-top:2rem;
    }
.bloc_home6{
    width:100%;
    height:20rem;
    display:flex;
    justify-content:center;
    margin:10px
}

.imageMoyen{
    height:2rem;
    width:2rem;
    border:1px solid red
}

.bloc_home7{
    width:30%;
    display:flex;
    justify-content:center;
    flex-direction:column;
    margin:10px;

}

    .home7-imageMoyen{
        border-radius:10px
    }

    .bloc-home7{
        width:100%;
        display:flex;
        justify-content:center;
        margin-top:2rem;
    }
    .bloc-home8{
        width:100%;
        display:flex;
        justify-content:space-between;
        align-items: center;
        margin-top:2rem;
    }

    .btn_home8{
        padding-right: 10rem;
    }

    .Btn_home8{
        width: 10rem;
        padding:1rem;
        background-color: rgba(49, 94, 240, 0.151);
        border-radius: 100px;
        border:none;
        cursor: pointer;
    }
    .bloc-home9{
        width:100%;
        display:flex;
        justify-content:center;
        margin-top:2rem;
    }

    .cadre-home11{
        width:25%;
        border-radius:10px; 
        padding:10px;
        margin:10px;
        box-shadow:1px 1px 10px
    }

    .bloc-home10{
        width:100%;
        display:flex;
        justify-content:center;
        flex-direction: column;
        margin-top:2rem;
        background: rgba(128, 128, 128, 0.116);
        padding-bottom: 3rem;
    }
    .bloc_home10{
        width:100%;
        display:flex;
        justify-content:center;
        flex-direction: column;
        margin-top:2rem;
    }
    .bloc_home10_1{
        width:100%;
        display:flex;
        justify-content:center;
        margin-top: 2rem;
    }

    .bloc_home10_2{
        width:100%;
        display:flex;
        justify-content:center;
        flex-direction: row-reverse;
        margin-top: 2rem;
    }



    .cadre-home10{
        width: 100%;
        height: 27rem;
        display:flex;
        justify-content:flex-start;
        align-items: center;

    }
    .cadre-petit-image-home10{
        width: 100%;
        height: 100%;
        border-radius: 10px;
    }
    .cadre-petitEspace{
        width: 60%;
    }
    .femme{
        border-radius: 40px;
    }
    .cadre_home10{
        padding-left: 2rem;
    }
    .cadre-petit-image{
        width: 20rem;
        position: absolute;
        margin-left: 3rem;
        display: flex;
        justify-content: center;
        flex-direction: column;
        align-items: center;
        margin-top: -3rem;
    }
    .cadre_petit_image{
        display: flex;
        justify-content: center;
    }
    .barre2{
        width: 100%;
        background: white;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        flex-direction: column;
        align-items: center;
    }

    .barre1{
        background: white;
        border-radius: 10px;
        width: 50px;
        margin: 5px;
        text-align: center;
    }

    .bloc-home11{
        width:100%;
        display:flex;
        justify-content:center;
        align-items: center;
        margin-top:5rem;
    }


    .bloc_home_11{
        padding-left: 1rem;
    
    }

    .image-bloc-home11{
        border-radius: 10px;
    }

    .cadre_bloc_home11{
        width: 100%;
        display: flex;
        margin-top: 2rem;
    }

    .box_bloc_home11{
        margin-left: 1.5rem;
    }

    .cadre_image_home11{
        height: 100%;
    }
    .cadre_image_home11 img{
        height: 100%;
        width: 100%;
        object-fit: cover;
    }


    .bloc-home12{
        width:100%;
        display:flex;
        justify-content:center;
        margin-top:2rem;
        }
        .bloc-home13{
            width:100%;
            display:flex;
            justify-content:center;
            margin-top:2rem;
            }
    .bloc_home_13{
        width: 100%;
        display: flex;
        justify-content: center;
    }
    .cadre_home13{
        border: 1px solid blue;
        width: 15rem;
        border-radius: 10px;
        margin: 10px;
        padding: 10px;
    }
    .box_home13{
        height: 3rem;
        width: 3rem;
        display: flex;
        align-items: center;
    }
    .image_home13{
        border-radius: 100%;
    }
 
    .box_image_home13{
        margin-left: 1rem;
    }

    .etoile{
        margin-top: 2rem;
    }

    .bloc-home14{
        width:100%;
        display:flex;
        justify-content:center;
        margin-top:2rem;
        }

        .bloc_home_14{
            width: 100%;
            display: flex;
            justify-content: space-between;
            background-color: blue;
            border-radius: 30px;
            color:white;
            padding: 2rem;
            margin-top: 5rem;
        }

    .input-suscrib{
        width: 100%;
        border: none;
    }

    .cadreInput{
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: white;
        border-radius: 10px;
        padding:3px;
        margin-top: 2rem;
    }

    .btn-suscrib{
        width: 10rem;
        border-radius: 10px;
        border:none;
        padding: 5px 0px;
        background: blue;
        color:white;
        cursor:pointer;
        border:1px solid white;
    }

    .image-immeuble{
        border: 1px solid red;
        width: 75%;
        margin-left: 2rem;
        
    }

    .cadre_home14{
        width: 100%;
    }
    .box_barre2{
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        padding:5px;
    }

    .carre_barre2{
        width: 100%;
        display: flex;
        justify-content: center;
        background-color: rgba(128, 128, 128, 0.336);
        border-radius: 5px;
    }

    .carre_barre_1{
        padding:5px
    }

    .btn_payment{
        background-color: blue;
        width: 100%;
        border-radius: 100px;
        border:none;
        color:white;
        padding: 1rem;
        cursor: pointer;
    }

</style>

