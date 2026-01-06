<template>
    <header>
      <nav>
        <div class="w-full flex justify-start">
            <RouterLink to="/">
              <img class="logo" src="/you.png" alt="youtube Logo">
            </RouterLink>
          <form>
            <input
              type="text" 
              placeholder="search..."
              />
          </form>
        </div>
      
        <div class="menu">
          <div>
          <h1>Bienvenue Sur le site de Streamin de la WWE Smackdown VS RAw </h1>
        </div>
          <RouterLink class="noir" to="/">Catch Attaque </RouterLink>
        </div>
      </nav>
    </header>
  </template>
    <script>
    export default {
        name : "HeaderNavbar"
    }
    </script>

    <style>
    header{
      width:100%
    }
    nav{
        width:100%;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction:column
    }
    .menu{
      width: 100%;
      display: flex;
      justify-content: space-around;
      align-items: center;
      background-color: black;
      padding: 3rem;
      border-radius: 15px;
      margin: 10px;
      margin-bottom:3rem;
      color:white
    }
    .logo{
      height: 4rem;
    }
    .noir{
      color:white;
      text-decoration: none;
      font-weight: bold;
      display:flex;
      margin-right:1rem
    }

    .router-link-exact-active {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 10px;
      text-decoration-color: blue; /* Change la couleur du soulignement */
      font-weight: bold;
      color:white
    }

    .btn-head{
      padding-left:3px;
    }

    .btn0{
      background:gray;
      border:none
    }

    .iconeHeader{
      background:red;
    }
    </style>