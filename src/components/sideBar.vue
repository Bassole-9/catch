<template>
    <div class="side">
        <ul>
            <li><RouterLink to="/">Acceuil</RouterLink></li>
            <li><RouterLink to="/admin/dashbord">Dashboard</RouterLink></li>
            <li><RouterLink to="/admin/user/index">user</RouterLink></li>
            <li><RouterLink to="/admin/cocktails/index">cocktails</RouterLink></li>
            
            
        </ul>
    </div> 
</template>
<script>
export default {
    name : "SideBar"
}
</script>

<style>user
.side ul{
    border-right:1px solid black
}

.side{
    border-right:2px solid black
}
</style>