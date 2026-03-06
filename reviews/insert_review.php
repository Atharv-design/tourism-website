<?php

include("../includes/session.php");
include("../config/config.php");

$user_id = $_SESSION['user_id'];

$destination_id = $_POST['destination_id'];
$rating = $_POST['rating'];
$review = $_POST['review'];

$sql = "INSERT INTO reviews(user_id,destination_id,rating,review)
VALUES('$user_id','$destination_id','$rating','$review')";

mysqli_query($conn,$sql);

header("Location: ../destinations/destination_details.php?id=$destination_id");

?>