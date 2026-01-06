<script>
import axios from "axios";

export default {
  name: "Mete",
  data() {
    return {
      joke: null, // Objet vide au départ
      loading: true, // Affichage du message de chargement
      error: null, // Gestion des erreurs
    };
  },
  async mounted() {
    const url = 'https://sportapi7.p.rapidapi.com/api/v1/player/750';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-host': 'sportapi7.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	console.log(result);
} catch (error) {
	console.error(error);
}
  },
};
</script>

<template>
  <div>
     <div class="bloc-home2">
            <div class="bloc_home2">
                <div class="btn-home">Al category</div>
                <div class="btn-home">Buy</div>
                <div class="btn-home">Rent</div>
                <div class="btn-home">co-Living</div>
            </div>
            <div class="bloc_home3">
                <div class="btn-home">view All</div>
            </div>
        </div>
        <div class="bloc-home3">
            <div class="cadre-home1">
                <div class="cadre-image-home"><img class="home7-imageMoyen" width="100%" height="100%" src="/maison.jpg"></div>
                <div class="cadre-descri-home">
                    <div class="btn-cadre-home1">apart</div>
                    <div class="btn-cadre-home1">apart</div>
                    <div class="btn-cadre-home1">apart</div>
                </div>
                <div class="cadre-prix">
                    <p>2005$/ Mois</p>
                </div>
                <div class=description>
                    <h2>destination</h2>
                    <h6>je vais bien apprendre vue js<br>je suis sur</h6>
                </div>
                <div>
                    <div>position <span>Abidjan, riviera 2</span></div>
                </div>
                <div class="cadre-descri-home">
                    <div class="flex-icone">ico <span>2 bedroom</span></div>
                    <div class="flex-icone">ico <span>2 bedroom</span></div> 
                    <div class="flex-icone">ico <span>2 bedroom</span></div> 
                </div>
                <div class="bare-home">
                    <div class="bar-top">
                        <div>
                            <p>Poste on 22 Oct, 2021</p>
                            <p>patel Estade</p>
                        </div>
                        <button class="btn-more">More Details</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="bloc-home4">
            <h1>Explore Real Estate in <span class="pop">popular</span> Indian Cities</h1>
        </div>
        <div class="bloc-home5">
            <div class="bloc_home5">
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
            </div>

            <div class="bloc_home5">
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
                <div class="carre-home5">
                    <img class="logoHome"  src="/you.png" alt="youtube Logo"/>
                    <div class="carreHome5">
                        <p>Dehi Nci</p>
                        <h3>36,000 + Propreties</h3>
                    </div>
                </div>
            </div>
        </div>
        <div class="bloc-home6">
            <div class="bloc_home6">
                <img width="100%" class="maisonCadre" src="/maison.jpg"/>
            </div>
            <div class="bloc_home6">
                <img width="100%" class="maisonCadre" src="/maison.jpg"/>
            </div>
        </div>
        <div class="bloc-home4">
            <h1>Top <span class="pop">Articles </span>on Real estate</h1>
        </div>
        <div class="bloc-home7">
            <div class="bloc_home7">
                <div>
                    <img class="home7-imageMoyen" width="100%" src="/maison.jpg"/>
                </div>
                <div>
                    <h3>Tips for drafting a strong lease <br> agreement</h3>
                    <h6>by sujay Ranght</h6>
                </div>
            </div>
            <div class="bloc_home7">
                <div>
                    <img class="home7-imageMoyen" width="100%" src="/maison.jpg"/>
                </div>
                <div>
                    <h3>Tips for drafting a strong lease <br> agreement</h3>
                    <h6>by sujay Ranght</h6>
                </div>
            </div>
            <div class="bloc_home7">
                <div>
                    <img class="home7-imageMoyen" width="100%" src="/maison.jpg"/>
                </div>
                <div>
                    <h3>Tips for drafting a strong lease <br> agreement</h3>
                    <h6>by sujay Ranght</h6>
                </div>
            </div>
            <div class="bloc_home7">
                <div>
                    <img class="home7-imageMoyen" width="100%" src="/maison.jpg"/>
                </div>
                <div>
                    <h3>Tips for drafting a strong lease <br> agreement</h3>
                    <h6>by sujay Ranght</h6>
                </div>
            </div>
        </div>
        <div class="bloc-home8">
            <div>
                <h1>We provide the <span class="pop">Best Based</span>  on the <br> <span class="pop">Proprety</span>That You Like</h1>
            </div>
            <div class="btn_home8"><button class="Btn_home8">Views All -></button></div>
        </div>
        <div class="bloc-home9">
            <div class="cadre-home11">
                <div class="cadre-image-home"><img class="home7-imageMoyen" width="100%" height="100%" src="/maison.jpg"></div>
                <div class="cadre-descri-home">
                    <div class="btn-cadre-home1">apart</div>
                    <div class="btn-cadre-home1">apart</div>
                    <div class="btn-cadre-home1">apart</div>
                </div>
                <div class="cadre-prix">
                    <p>2005$/ Mois</p>
                </div>
                <div class=description>
                    <h2>destination</h2>
                    <h6>je vais bien apprendre vue js<br>je suis sur</h6>
                </div>
                <div>
                    <div>position <span>Abidjan, riviera 2</span></div>
                </div>
                <div class="cadre-descri-home">
                    <div class="flex-icone">ico <span>2 bedroom</span></div>
                    <div class="flex-icone">ico <span>2 bedroom</span></div> 
                    <div class="flex-icone">ico <span>2 bedroom</span></div> 
                </div>
                <div class="bare-home">
                    <div class="bar-top">
                        <div>
                            <p>Poste on 22 Oct, 2021</p>
                            <p>patel Estade</p>
                        </div>
                        <button class="btn-more">More Details</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="bloc-home10">
            <div class="bloc_home10">
                <h1>How Easily it <span class="pop">Works</span> For Yoy</h1>
                <p>How does Real Estate Industry Work ? The Real estate industry works because<br> the value of real estate to rise</p>
            </div>
            <div class="bloc_home10_1">
                <div class="cadre-home10">
                    <div class="cadre-petitEspace">
                        <div class="cadre-petit-image">
                            <div class="cadre_petit_image">
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                            </div>
                            <div class="barre2">barre2</div>
                        </div>
                    </div>
                    <div class="cadre-petit-image-home10"><img class="femme" width="100%" height="100%" src="/femme.jpg"/></div>
                </div>
                <div class="cadre-home10">
                    <div class="cadre_home10">
                        <h2> 1. Search Property Type</h2>
                        <p>Typically, the purpose of a life estate deed is to<br> provide for transfer of the property to the desired person</p>
                    </div>
                </div>
            </div>
            <div class="bloc_home10_2">
                <div class="cadre-home10">
                    <div class="cadre-petitEspace">
                        <div class="cadre-petit-image">
                            <div class="cadre_petit_image">
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                                <div class="barre1">barre1</div>
                            </div>
                            <div class="barre2">barre2</div>
                        </div>
                    </div>
                    <div class="cadre-petit-image-home10"><img class="femme" width="100%" height="100%" src="/femme.jpg"/></div>
                </div>
                <div class="cadre-home10">
                    <div class="cadre_home10">
                        <h2> 2. Search Property Type</h2>
                        <p>Typically, the purpose of a life estate deed is to<br> provide for transfer of the property to the desired person</p>
                    </div>
                </div>
            </div>
            <div class="bloc_home10_1">
                <div class="cadre-home10">
                    <div class="cadre-petitEspace">
                        <div class="cadre-petit-image">
                            <div class="barre2">
                                <div class="box_barre2">
                                    <div class="carre_barre_1"><input type="checkbox" value=""/></div>
                                    <div class="carre_barre2">Google Pay</div>
                                </div>
                                <div class="box_barre2">
                                    <div class="carre_barre_1"><input type="checkbox" value=""/></div>
                                    <div class="carre_barre2">Amazone Pay</div>
                                </div>
                                <div class="box_barre2">
                                    <button class="btn_payment">Moke payement</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="cadre-petit-image-home10"><img class="femme" width="100%" height="100%" src="/femme.jpg"/></div>
                </div>
                <div class="cadre-home10">
                    <div class="cadre_home10">
                        <h2> 3. MAke EAsy Payment</h2>
                        <p>Typically, the purpose of a life estate deed is to<br> provide for transfer of the property to the desired person</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="bloc-home11">
            <div class="cadre_image_home11">
                    <img class="image-bloc-home11" src="/images.jpeg"/>
            </div>
            <div class="bloc_home_11">
                <h1>We are the Leader in the real estate</h1>
                <p>
                    our company dedicated to innovations the luxury real industry,<br>
                    offers absolutely new experiences throught a global network of exeptionql agent
                    </p>
                        <p>
                        our company dedicated to innovations the luxury real industry,<br>
                        offers absolutely new experiences throught a global network of exeptionql agent
                        </p>
                <div class="cadre_bloc_home11">
                    <div>
                        12 +
                        <p>years<br>Of Experience</p>
                    </div>
                    <div class="box_bloc_home11">
                        55,000 +
                        <p>years<br>Of Experience</p>
                    </div>
                    <div class="box_bloc_home11">
                        10M+
                        <p>years<br>Of Experience</p>
                    </div>
                    <div class="box_bloc_home11">
                        18M+
                        <p>years<br>Of Experience</p>
                    </div>
                    
                </div>
            </div>
        </div>
        <div class="bloc-home12">
            <div class="bloc_home10">
                <h2>see what our Clients is saying <br>about our serice <span class="pop">Works</span> For Yoy</h2>
            </div>
        </div>
        <div class="bloc-home13">
            <div class="bloc_home_13">
                <div class="cadre_home13">
                    <div class="box_home13">
                        <img class="image_home13" height="100%" width="100%" src="/images.jpeg"/>
                        <div class="box_image_home13">
                            <h2>ano</h2>
                            <h6>Community manager</h6>
                        </div>
                    </div>
                    <div class="etoile">^^^^^</div>
                    <div class="description-bloc-home13">
                        <h5>we were very impressed at how quicky the<br>outstanding renal manies were returned to us, <br>withing 1-2 days</h5>
                    </div>
                </div>
                <div class="cadre_home13">
                    <div class="box_home13">
                        <img class="image_home13" height="100%" width="100%" src="/images.jpeg"/>
                        <div class="box_image_home13">
                            <h2>ano</h2>
                            <h6>Community manager</h6>
                        </div>
                    </div>
                    <div class="etoile">^^^^^</div>
                    <div class="description-bloc-home13">
                        <h5>we were very impressed at how quicky the<br>outstanding renal manies were returned to us, <br>withing 1-2 days</h5>
                    </div>
                </div>
                <div class="cadre_home13">
                    <div class="box_home13">
                        <img class="image_home13" height="100%" width="100%" src="/images.jpeg"/>
                        <div class="box_image_home13">
                            <h2>ano</h2>
                            <h6>Community manager</h6>
                        </div>
                    </div>
                    <div class="etoile">^^^^^</div>
                    <div class="description-bloc-home13">
                        <h5>we were very impressed at how quicky the<br>outstanding renal manies were returned to us, <br>withing 1-2 days</h5>
                    </div>
                </div>
                <div class="cadre_home13">
                    <div class="box_home13">
                        <img class="image_home13" height="100%" width="100%" src="/images.jpeg"/>
                        <div class="box_image_home13">
                            <h2>ano</h2>
                            <h6>Community manager</h6>
                        </div>
                    </div>
                    <div class="etoile">^^^^^</div>
                    <div class="description-bloc-home13">
                        <h5>we were very impressed at how quicky the<br>outstanding renal manies were returned to us, <br>withing 1-2 days</h5>
                    </div>
                </div>

            </div>
        </div>
        <div class="bloc-home14">
            <div class="bloc_home_14">
                <div class="cadre_home14">
                    <h2>Get the latest news and <br>
                        special offers for you
                    </h2>
                    <div class="cadreInput">
                        <input class="input-suscrib" type="text" placeholder="enter your email here"/>
                        <button class="btn-suscrib">Subscribe</button>
                    </div>
                </div>
                <div class="image-immeuble">
                    <img class="images-immeuble" height="100%" width="100%" src="/immeuble.jpeg"/>
                </div>
            </div>
        </div>
  
  </div>
</template>

<style scoped>
    

</style>
