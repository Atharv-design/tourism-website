<?php include("../includes/header.php"); ?>
<?php include("../config/config.php"); ?>

<div class="lux-container">

<h1 class="lux-title">Explore Destinations</h1>

<div class="lux-grid">

<?php

$sql = "SELECT * FROM destinations";
$result = mysqli_query($conn,$sql);

while($row = mysqli_fetch_assoc($result))
{

$name = strtolower(trim($row['name']));

$image = "../images/destinations/".$name."/".$name."1.jpg";

?>

<a href="destination_details.php?id=<?php echo $row['id']; ?>" class="lux-card">

<div class="lux-image"
style="background-image:url('<?php echo $image; ?>');">

<div class="lux-overlay">

<h2><?php echo $row['name']; ?></h2>

<p><?php echo $row['location']; ?></p>

<div class="lux-btn">Explore Destination →</div>

</div>

</div>

</a>

<?php
}
?>

</div>

</div>

<?php include("../includes/footer.php"); ?>