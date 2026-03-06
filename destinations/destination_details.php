<?php include("../includes/header.php"); ?>
<?php include("../config/config.php"); ?>
<?php include("../config/tourism_info.php"); ?>

<?php

$id = $_GET['id'] ?? 0;

$sql = "SELECT * FROM destinations WHERE id='$id'";
$result = mysqli_query($conn,$sql);

if(!$result || mysqli_num_rows($result)==0)
{
echo "<div class='container'><h2>Destination not found</h2></div>";
include("../includes/footer.php");
exit;
}

$row = mysqli_fetch_assoc($result);

$name = strtolower(trim($row['name']));

/* SAFE CHECK */
$info = $tourism_info[$name] ?? null;


/* DEFAULT FALLBACK DATA */
if(!$info)
{
$info = [

"title" => $row['name'],

"about" => $row['description'] ?? "No description available.",

"places" => [],

"things" => [],

"food" => [],

"travel" => [],

"map" => "https://www.google.com/maps?q=".$row['name']."&output=embed",

"gallery" => []

];
}

$hero_image = "../images/destinations/$name/".$name."1.jpg";

?>


<section class="destination-hero"
style="background-image:url('<?php echo $hero_image; ?>');">

<div class="destination-hero-overlay">

<h1><?php echo htmlspecialchars($info['title']); ?></h1>

<a href="https://www.google.com/maps/dir/?api=1&destination=<?php echo urlencode($row['name']); ?>"
target="_blank"
class="hero-btn">

Navigate 🚗

</a>

</div>

</section>



<div class="container">


<div class="tabs">

<button class="tab-btn active" onclick="openTab(event,'about')">About</button>

<button class="tab-btn" onclick="openTab(event,'places')">Places</button>

<button class="tab-btn" onclick="openTab(event,'things')">Things</button>

<button class="tab-btn" onclick="openTab(event,'food')">Food</button>

<button class="tab-btn" onclick="openTab(event,'travel')">Travel</button>

<button class="tab-btn" onclick="openTab(event,'map')">Map</button>

<button class="tab-btn" onclick="openTab(event,'weather')">Weather</button>

<button class="tab-btn" onclick="openTab(event,'distance')">Distance</button>

<button class="tab-btn" onclick="openTab(event,'gallery')">Gallery</button>

</div>



<!-- ABOUT -->

<div id="about" class="tab-content active">

<h2>About <?php echo htmlspecialchars($row['name']); ?></h2>

<p><?php echo htmlspecialchars($info['about']); ?></p>

</div>



<!-- PLACES -->

<div id="places" class="tab-content">

<h2>Popular Places</h2>

<ul>

<?php

if(!empty($info['places']))
foreach($info['places'] as $place)
echo "<li>".htmlspecialchars($place)."</li>";

else
echo "<li>No data available</li>";

?>

</ul>

</div>



<!-- THINGS -->

<div id="things" class="tab-content">

<h2>Things To Do</h2>

<ul>

<?php

if(!empty($info['things']))
foreach($info['things'] as $thing)
echo "<li>".htmlspecialchars($thing)."</li>";

else
echo "<li>No data available</li>";

?>

</ul>

</div>



<!-- FOOD -->

<div id="food" class="tab-content">

<h2>Food</h2>

<ul>

<?php

if(!empty($info['food']))
foreach($info['food'] as $food)
echo "<li>".htmlspecialchars($food)."</li>";

else
echo "<li>No data available</li>";

?>

</ul>

</div>



<!-- TRAVEL -->

<div id="travel" class="tab-content">

<h2>Travel Info</h2>

<ul>

<?php

if(!empty($info['travel']))
foreach($info['travel'] as $travel)
echo "<li>".htmlspecialchars($travel)."</li>";

else
echo "<li>No data available</li>";

?>

</ul>

</div>



<!-- MAP -->

<div id="map" class="tab-content">

<iframe
src="<?php echo $info['map']; ?>"
width="100%"
height="400"
style="border:0;border-radius:10px;">
</iframe>

</div>



<!-- WEATHER -->

<div id="weather" class="tab-content">

<div id="weather-box">Loading weather...</div>

</div>



<!-- DISTANCE -->

<div id="distance" class="tab-content">

<input type="text"
id="user-location"
placeholder="Enter your city"
class="input">

<button onclick="calculateDistance()" class="btn">

Calculate Distance

</button>

<p id="distance-result"></p>

</div>



<!-- GALLERY -->

<div id="gallery" class="tab-content">

<div class="gallery">

<?php

$folder = "../images/destinations/$name/";

if(is_dir($folder))
{

$images = glob($folder."*.jpg");

foreach($images as $img)
{

$file = basename($img);

$title = $info['gallery'][$file]['title'] ?? $row['name'];

$desc = $info['gallery'][$file]['desc'] ?? "";

echo "

<div class='gallery-item'>

<img src='$img' onclick=\"openLightbox('$img')\">

<div class='gallery-info'>

<h3>$title</h3>

<p>$desc</p>

</div>

</div>

";

}

}

?>

</div>

</div>



</div>



<div id="lightbox" class="lightbox">

<span class="lightbox-close" onclick="closeLightbox()">&times;</span>

<img id="lightbox-img">

</div>



<script>

function openTab(evt, tabName)
{

document.querySelectorAll(".tab-content").forEach(t=>t.classList.remove("active"));

document.getElementById(tabName).classList.add("active");

document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));

evt.currentTarget.classList.add("active");

}


function openLightbox(src)
{

document.getElementById("lightbox").style.display="block";

document.getElementById("lightbox-img").src=src;

}


function closeLightbox()
{
document.getElementById("lightbox").style.display="none";
}


fetch("https://wttr.in/<?php echo urlencode($row['name']); ?>?format=j1")

.then(r=>r.json())

.then(data=>{

document.getElementById("weather-box").innerHTML=

"Temperature: "+data.current_condition[0].temp_C+"°C<br>"+

"Condition: "+data.current_condition[0].weatherDesc[0].value;

});


function calculateDistance()
{

var city=document.getElementById("user-location").value;

var url="https://www.google.com/maps/dir/"+city+"/<?php echo urlencode($row['name']); ?>";

document.getElementById("distance-result").innerHTML=

"<a href='"+url+"' target='_blank'>View Distance on Map</a>";

}

</script>


<?php include("../includes/footer.php"); ?>