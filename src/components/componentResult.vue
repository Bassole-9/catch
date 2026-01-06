<template>
    <div>
        <table v-if="foot.matches && foot.matches.length">
            <thead>
                <tr>
                <th>Date</th>
                <th>Équipe Domicile</th>
                <th>Équipe Extérieure</th>
                <th>Score</th>
                <th>arbitre du match</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="match in foot.matches" :key="match.id">
                <td>{{ new Date(match.utcDate).toLocaleDateString() }}</td>
                <td>{{ match.homeTeam.name }}</td>
                <td>{{ match.awayTeam.name }}</td>
                <td>
                    <span v-if="match.score.fullTime.home !== null">
                    {{ match.score.fullTime.home }} - {{ match.score.fullTime.away }}
                    </span>
                    <span v-else>Match non joué</span>
                </td>
                <td>
                    <ul v-if="match.referees && match.referees.length">
                        <li v-for="references in match.referees">
                            {{references.name}}<br> ref : {{references.type}}<br>NAtionalité : {{references.nationality}}
                        </li>
                    </ul>
                    <p v-else>pas d'arbitre disponible</p>
                </td>
                </tr>
            </tbody>
            </table>

    </div>

</template>
<script>
export default {
    name :"Resultats",
    props : {
        foot : Object
    },
    data(){

    }
}
</script>

<style>

</style>