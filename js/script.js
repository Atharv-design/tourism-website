// HERO SLIDESHOW

const hero = document.querySelector(".hero");

if(hero)
{

const images =
[
"images/hero/hero1.jpg",
"images/hero/hero2.jpg",
"images/hero/hero3.jpg",
"images/hero/hero4.jpg",
"images/hero/hero5.jpg"
];

let index = 0;

function changeHero()
{
hero.style.backgroundImage = `url(${images[index]})`;

index++;

if(index >= images.length)
index = 0;
}

changeHero();

setInterval(changeHero, 3000);

}


// LIGHTBOX GALLERY

function openLightbox(src)
{
document.getElementById("lightbox").style.display = "block";
document.getElementById("lightbox-img").src = src;
}

function closeLightbox()
{
document.getElementById("lightbox").style.display = "none";
}