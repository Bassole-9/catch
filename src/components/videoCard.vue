<template>
        <!-- envoie de id proposé par l'API dans ma page des video/id pour la lecture de video cliqué -->
    <RouterLink :to="`video/${videoInfo.video.videoId}`">
        <div class="bass"
        @mouseover="isHovering = true"
        @mouseleave="isHovering = false">
        <img :src="isHovering && videoInfo.video.movingThumbnails && videoInfo.video.movingThumbnails.length > 0 ? videoInfo.video.movingThumbnails[0].url : videoInfo.video.thumbnails[0].url" alt="Thumbnail" />

            <h3 class="title">{{videoInfo.video.title}}</h3>
            <h3>RTL9</h3>
            <p class="vuess">
                {{videoInfo.video.stats.views}} views -
                {{videoInfo.video.publishedTimeText}}
            </p>
        </div>
    </RouterLink>
</template>

<script>
export default {
    name:"VideoCard",
    props : {
        videoInfo : Object,
    },
    data(){
        return{
            isHovering : false
        }
    }
};
</script>


<style>
.bass{
   width: 20rem;
   margin: 2rem;
   padding: 2rem;
   border-radius: 10px;
   background-color: white;
   box-shadow: 1px 1px 10px;
   flex-wrap: wrap;
   img{
    width: 100%;
    border-radius: 10px;
   }
}
.title{
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.5rem;
    font-weight: bold;
    margin-top: 1rem;

}
h3{
    margin-top: 0.5rem;
}
.vuess{
    margin-top: 0.5rem;
}

</style>