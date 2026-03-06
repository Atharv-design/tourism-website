<?php include("includes/header.php"); ?>

<section class="home-hero">

<div class="home-hero-overlay">

<h1>Explore the World</h1>

<p>Discover luxury destinations across the globe</p>

<a href="destinations/destinations_list.php"
class="home-hero-btn">

Explore Now

</a>

</div>

</section>


<script>

const heroImages = [

"images/destinations/goa/goa1.jpg",
"images/destinations/bali/bali1.jpg",
"images/destinations/dubai/dubai1.jpg",
"images/destinations/paris/paris1.jpg",
"images/destinations/manali/manali1.jpg"

];

let heroIndex = 0;

const hero = document.querySelector(".home-hero");

function changeHero()
{

hero.style.backgroundImage =
"url('" + heroImages[heroIndex] + "')";

heroIndex++;

if(heroIndex >= heroImages.length)
heroIndex = 0;

}

changeHero();

setInterval(changeHero, 4000);

</script>


<?php include("includes/footer.php"); ?>