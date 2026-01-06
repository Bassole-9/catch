<template>
    <div class="cadre">
        <div>
            <div class="lien-contact">
                <button class="btn-contact">Acceuil</button> /
                <button class="btn-contact">Retrait</button>
            </div>
            <div>
                <h4>quel est le delais de reception d'un retrait ? </h4>
            </div>
            <div class="border-contact">
                    <p>
                        Chaque demande de retrait est habituellement traitée sous 48 heures maximum ⏱
                        <br>👀 Une fois le retrait validé, ton retrait apparaît dans la section “Mes opérations”.
                        <br>⏳ il faut compter entre 24 heures à 5 jours maximum pour recevoir ton retrait sur ton compte mobile money. ⏳ 
                        <br>Merci d'attendre la fin de ce délai, votre argent vous sera bel et bien crédité, sur votre compte mobile money ou retournés sur votre compte betclic.

                        ⛔ Il n'est pas nécessaire de contacter le service client AVANT que ce délai ne soit passé ! ⛔
                        Ne t'inquiète pas, tu auras bel et bien ton argent ! 😉
                    </p>
                    <div >
                        Attention, tu peux effectuer une demande de retrait qu'une fois toutes les 5 minutes, uniquement si ton compte est validé et seulement en direction d'un numéro de téléphone utilisé pour déposer sur ton compte Betclic.
                        Pense à uniquement déposer ce que tu souhaites jouer, notre plateforme étant une plateforme de jeu et non une plateforme bancaire.
                    </div>
            </div>
            <div></div>
        </div>
    </div>
</template>

<script>
export default {
    name:"Delais"
}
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
</style>