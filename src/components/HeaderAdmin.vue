    <template>
        <div class="cadre-headerAdmin">
            <div class="heardAdmin">
                HEADER AKA FOR AKA KAI
            </div>
            <div class="cadre_btn2">
                <button @click="logout()" class=btn2>logout</button>
            </div>
        </div>
    </template>
    <script>
    import {accountService} from "@/_services"
    export default {
        name : "HeaderAdmin",
        methods:{
            logout(){
                accountService.logout()
                this.$router.push('/')
            }
        }
    }
    </script>

    <style>
    .heardAdmin{
        border-bottom:2px solid black;
        width:100%;
        display:flex;
        justify-content:center;
    }
    .cadre-headerAdmin{
        width:100%;
        display:flex;
        justify-content:space-between;
    }
    .cadre_btn2{
        margin-right:20px;
        padding:1rem;
        width:4rem;
    }
    .btn2{
        cursor:pointer
    }
    </style>