<?php

include("../includes/header.php");
include("../config/config.php");

$destination_id = $_GET['destination_id'];

$sql = "SELECT reviews.*, users.name
FROM reviews
JOIN users ON reviews.user_id = users.id
WHERE destination_id='$destination_id'";

$result = mysqli_query($conn,$sql);

?>

<h2>Reviews</h2>

<?php

while($row=mysqli_fetch_assoc($result))
{

?>

<div>

<h4><?php echo $row['name']; ?></h4>

Rating: <?php echo $row['rating']; ?>/5

<p><?php echo $row['review']; ?></p>

</div>

<hr>

<?php
}

?>

<?php include("../includes/footer.php"); ?>