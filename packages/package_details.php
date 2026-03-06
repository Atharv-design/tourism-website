<?php
include("../includes/header.php");
include("../config/config.php");

$id = $_GET['id'];

$query = mysqli_query($conn,"SELECT * FROM packages WHERE id='$id'");
$pkg = mysqli_fetch_assoc($query);

$image_number = rand(1,39);
$image = "../assets/images/packages/package".$image_number.".jpg";
?>

<style>

/* MAIN CONTAINER */

.details-container{

max-width:1100px;
margin:120px auto;
background:linear-gradient(145deg,#020617,#04122b);
padding:35px;
border-radius:20px;
color:white;

box-shadow:
0 0 20px rgba(255,215,0,0.2),
0 0 40px rgba(0,0,0,0.6);

}

/* HEADER IMAGE */

.details-img{

width:100%;
height:350px;
object-fit:cover;
border-radius:15px;
margin-bottom:25px;

}

/* TITLE */

h1{

font-size:32px;
margin-bottom:5px;

}

.subtitle{

color:#aaa;
margin-bottom:25px;

}

/* SECTION CARD */

.section{

background:rgba(255,255,255,0.03);
padding:20px;
border-radius:15px;
margin-bottom:25px;

border:1px solid rgba(255,215,0,0.15);

}

.section-title{

color:gold;
font-size:20px;
margin-bottom:15px;
font-weight:600;

}

/* ROOM SELECT BUTTONS */

.room-options{

display:flex;
gap:15px;
flex-wrap:wrap;

}

.room-options input{

display:none;

}

.room-options label{

padding:10px 20px;
border-radius:30px;
cursor:pointer;
border:1px solid gold;
color:gold;
transition:.3s;

}

.room-options input:checked + label{

background:gold;
color:black;
font-weight:bold;

}

/* PRICE BOX */

.price-box{

display:flex;
justify-content:space-between;
align-items:center;

}

.price{

font-size:28px;
color:gold;
font-weight:bold;

}

.book-btn{

background:gold;
color:black;
padding:12px 30px;
border:none;
border-radius:30px;
cursor:pointer;
font-weight:bold;

}

/* PROFESSIONAL ROOM GALLERY */

.room-gallery{

display:grid;
grid-template-columns:repeat(3,1fr);
gap:18px;
margin-top:20px;

}

.room-gallery img{

width:100%;
aspect-ratio:4/3;
object-fit:cover;
border-radius:12px;
cursor:pointer;
transition:.3s;

box-shadow:0 5px 20px rgba(0,0,0,0.5);

}

.room-gallery img:hover{

transform:scale(1.05);

box-shadow:
0 0 15px gold,
0 0 30px rgba(255,215,0,0.3);

}

/* RESPONSIVE */

@media(max-width:900px){

.room-gallery{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:600px){

.room-gallery{

grid-template-columns:1fr;

}

}

</style>


<div class="details-container">

<img src="<?php echo $image; ?>" class="details-img">

<h1><?php echo $pkg['package_name']; ?></h1>

<div class="subtitle"><?php echo $pkg['description']; ?></div>


<!-- BASIC INFO -->

<div class="section">

<div class="section-title">🏨 Basic Information</div>

Hotel: <?php echo $pkg['hotel']; ?><br>
City: Luxury Destination<br>
Country: India<br>
Rating: ⭐⭐⭐⭐⭐

</div>


<!-- ROOM SELECT -->

<div class="section">

<div class="section-title">🛏 Select Your Room</div>

<div class="room-options">

<input type="radio" id="standard" name="room" value="<?php echo $pkg['price']; ?>" checked>
<label for="standard">Standard Room</label>

<input type="radio" id="deluxe" name="room" value="<?php echo $pkg['price']+2000; ?>">
<label for="deluxe">Deluxe Room (+ ₹2000)</label>

<input type="radio" id="suite" name="room" value="<?php echo $pkg['price']+5000; ?>">
<label for="suite">Suite Room (+ ₹5000)</label>

</div>

</div>


<!-- ROOM GALLERY -->

<div class="section">

<div class="section-title">📸 Room Gallery</div>

<div id="roomGallery" class="room-gallery"></div>

</div>


<!-- PRICE -->

<div class="section">

<div class="section-title">💰 Price</div>

<div class="price-box">

<div class="price" id="roomPrice">

₹<?php echo number_format($pkg['price']); ?>

</div>

<button class="book-btn" onclick="goToBooking()">
Book Now
</button>

<script>

function goToBooking()
{
window.location.href = "../booking/book_now.php?package_id=<?php echo $pkg['id']; ?>";
}

</script>

</div>

</div>


<!-- FACILITIES -->

<div class="section">

<div class="section-title">🧾 Facilities</div>

Swimming Pool<br>
Restaurant<br>
Parking<br>
Gym<br>
Free WiFi<br>
Room Service

</div>


<!-- POLICIES -->

<div class="section">

<div class="section-title">📜 Policies</div>

Couple Friendly<br>
ID Required<br>
No Smoking<br>
No Pets

</div>

</div>


<script>

/* ROOM PHOTO DATABASE */

const roomPhotos = {

standard:[
"standard1.jpg",
"standard2.jpg",
"standard3.jpg",
"standard4.jpg",
"standard5.jpg",
"standard6.jpg",
"standard7.jpg",
"standard8.jpg"
],

deluxe:[
"dulex1.jpg",
"dulex2.jpg",
"dulex3.jpg",
"dulex4.jpg",
"dulex5.jpg",
"dulex6.jpg",
"dulex7.jpg",
"dulex8.jpg",
"dulex9.jpg",
"dulex10.jpg",
"dulex11.jpg",
"dulex12.jpg"
],

suite:[
"suite1.jpg",
"suite2.jpg",
"suite3.jpg",
"suite4.jpg",
"suite5.jpg",
"suite6.jpg",
"suite7.jpg",
"suite8.jpg",
"suite9.jpg",
"suite10.jpg",
"suite11.jpg",
"suite12.jpg"
]

};

const gallery = document.getElementById("roomGallery");
const rooms = document.querySelectorAll('input[name="room"]');
const priceBox = document.getElementById("roomPrice");


function loadGallery(type){

gallery.innerHTML="";

roomPhotos[type].forEach(function(photo){

let img=document.createElement("img");

img.src="../assets/images/rooms/"+photo;

gallery.appendChild(img);

});

}


rooms.forEach(function(room){

room.addEventListener("change",function(){

let price=this.value;
let type=this.id;

priceBox.innerHTML="₹"+Number(price).toLocaleString();

loadGallery(type);

});

});


/* DEFAULT LOAD */

loadGallery("standard");

</script>


<?php include("../includes/footer.php"); ?>