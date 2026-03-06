<?php
include("../includes/header.php");
include("../config/config.php");
?>

<style>

body{
margin:0;
font-family:Poppins;
background:linear-gradient(135deg,#020617,#0a0f2c);
}

/* FIX HEADER OVERLAY ISSUE */

header, .header, .navbar{
position:fixed;
top:0;
width:100%;
z-index:1 !important;
}

/* CONTAINER FIX */

.ultra-packages-container{
max-width:1400px;
margin:auto;
padding:140px 20px 60px 20px;
position:relative;
z-index:10;
}

/* TITLE */

.ultra-main-title{
text-align:center;
color:#FFD700;
font-size:48px;
margin-bottom:60px;
}

/* DESTINATION */

.ultra-destination-title{
color:#FFD700;
font-size:28px;
margin-bottom:25px;
border-left:4px solid gold;
padding-left:15px;
}

/* GRID */

.ultra-packages-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(350px,1fr));
gap:35px;
}

/* CARD */

.ultra-package-card{
background:#020617;
border-radius:18px;
overflow:hidden;
box-shadow:0 0 20px rgba(255,215,0,0.15);
transition:0.4s;
position:relative;
z-index:20;
}

.ultra-package-card:hover{
transform:translateY(-10px);
box-shadow:0 0 40px rgba(255,215,0,0.5);
}

/* IMAGE */

.ultra-package-img{
width:100%;
height:240px;
object-fit:cover;
}

/* BODY */

.ultra-package-body{
padding:20px;
color:white;
}

/* TEXT */

.ultra-package-name{
font-size:22px;
margin-bottom:8px;
}

.ultra-package-desc{
color:#bbb;
margin-bottom:15px;
}

.ultra-package-details span{
display:block;
margin-bottom:6px;
}

/* FOOTER */

.ultra-package-footer{
display:flex;
justify-content:space-between;
align-items:center;
margin-top:20px;
}

/* PRICE */

.ultra-price{
color:#FFD700;
font-size:24px;
font-weight:bold;
}

/* BUTTON FIX */

.ultra-book-btn{
background:gold;
color:black;
padding:10px 22px;
border-radius:30px;
font-weight:600;
cursor:pointer;
border:none;
position:relative;
z-index:9999;
}

.ultra-book-btn:hover{
background:white;
}

</style>

<div class="ultra-packages-container">

<h1 class="ultra-main-title">Luxury Travel Packages</h1>

<?php

$sql_dest = "SELECT * FROM destinations";
$result_dest = mysqli_query($conn,$sql_dest);

while($dest = mysqli_fetch_assoc($result_dest))
{

$destination_id = $dest['id'];
$destination_name = $dest['name'];

$sql_pkg = "SELECT * FROM packages WHERE destination_id='$destination_id'";
$result_pkg = mysqli_query($conn,$sql_pkg);

if(mysqli_num_rows($result_pkg) > 0)
{
?>

<h2 class="ultra-destination-title">
<?php echo $destination_name; ?> Luxury Packages
</h2>

<div class="ultra-packages-grid">

<?php while($pkg = mysqli_fetch_assoc($result_pkg)) {

$image_number = rand(1,39);
$image = "../assets/images/packages/package".$image_number.".jpg";
?>

<div class="ultra-package-card">

<img src="<?php echo $image; ?>" class="ultra-package-img">

<div class="ultra-package-body">

<h3 class="ultra-package-name">
<?php echo $pkg['package_name']; ?>
</h3>

<p class="ultra-package-desc">
<?php echo $pkg['description']; ?>
</p>

<div class="ultra-package-details">

<span>📅 <?php echo $pkg['days']; ?> Days / <?php echo $pkg['nights']; ?> Nights</span>

<span>🏨 <?php echo $pkg['hotel']; ?></span>

</div>

<div class="ultra-package-footer">

<div class="ultra-price">
₹<?php echo number_format($pkg['price']); ?>
</div>

<button class="ultra-book-btn"
onclick="window.location.href='package_details.php?id=<?php echo $pkg['id']; ?>'">
View Details
</button>

</div>

</div>

</div>

<?php } ?>

</div>

<?php
}
}
?>

</div>

<?php include("../includes/footer.php"); ?>