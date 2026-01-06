<template>
    <div class="cadre">
        <div class="cadre-close">
            <button class="croire">x</button>
            <div class="logo-center"><img class="logo" src="/you.png" alt="youtube Logo"></div>
        </div>
        <div class="cadre-aide">
            <div class="cadre-aide1"><h2>Comment pouvont nous vous aidez ??</h2></div>
            <input class="cadre-aide2" placeholder="quel est votre probleme ?"/>
        </div>
        <div class="cadre-info">
            <h3>Retard sur Delai traitement Documents</h3>
            <p>En raison d'un volume exceptionnellement élevé de demandes, le délai de traitement pour la validation des comptes, habituellement de 48 heures maximum, pourrait actuellement prendre un peu plus de temps</p>
        </div>
        <div class="titre-1">
            <h2>questions frequents</h2>
        </div>
        <div class="cadre-info2">
            <RouterLink to="contact/Delais"><div class="text-info2">quel est le delais de receptions d'un retrait ? <span>></span></div></RouterLink>
            <div class="text-info2">Comment reactivez mon compteb Betclic <span>></span></div>
            <div class="text-info2">Je n'arrive pas a faire un retraire ! <span>></span></div>
            <div class="text-info2">toutes les information pour retirer <span>></span></div>
            <div class="text-info2_1">les depots sont-ils immediatement crédité sur mon compte ? <span>></span></div>
        </div>

    </div>
</template>

<script>
export default {
    name:"contact"
};
</script>

<style>
.btn-contact{
    border:none;
    cursor:pointer;
}
.btn-contact:hover{
   color:black;
   font-weight:bold;
   transition-duration:1s
}
.lien-contact{
display:flex
}
.cadre-close{
    width:100%;
    background-color:red;
    display:flex;
    align-items:center;
    padding:1rem;
    margin-top: 30rem;
}
.croire{
    color:white;
    font-size:23px;
    font-weight:bold;
    background:none;
    cursor:pointer;
    border:none
}
.croire:hover{
    background:white;
    border-radius:5px;
    opacity:0.3;
}

.logo-center{
    width:100%;
    display: flex;
    justify-content:center;
}
.cadre-aide{
    width:100%;
    background-color:brown;
    display:flex;
    justify-content:center;
    flex-direction:column;
    align-items:center;
    color:white;
    font-weight:bold;
    padding:3rem

}
.cadre-aide .cadre-aide2{
    width:50%;
}

.border-contact{
    border:1px solid black;
    padding:2rem;
    border-radius:20px;
    margin-top:1rem
}

.logo{
    border-radius: 10rem;
}

.cadre-info{
    border-radius:10px;
    padding:2rem;
    background:gray;
    margin-top:2rem;
    color:black
}

.titre-1{
    width:100%;
    display:flex;
    margin-top:2rem;
}
.titre-1 h2{
    font-weight:bold;
}
.cadre-info2{
    width:100%;
    margin-top:2px;
    padding:2rem;
    background:white;
    border-radius:10px;
}
.text-info2{
    font-weight:bold;
    font-size:16px;
    width:100%;
    display:flex;
    justify-content:space-between;
    cursor:pointer;
    border-bottom:1px solid gray;
    padding-bottom:1rem;
    margin-bottom:1rem
}
.text-info2_1{
    font-weight:bold;
    font-size:16px;
    width:100%;
    display:flex;
    justify-content:space-between;
    cursor:pointer;
    padding-bottom:1rem;
    margin-bottom:1rem
}
.sujet{
    width:100%;
    display:grid;
    grid-template-columns: repeat(6, 1fr);
    grid-gap: 10px;
}
.carre-contact{
    height:7rem;
    width:7rem;
    border-radius:10px;
    display:flex;
    justify-content:center;
    align-items:center;
    background:white;
}

</style>
