<?php

include("../../includes/session.php");
include("../../config/config.php");

$user_id = $_SESSION['user_id'];
$destination_id = $_GET['destination_id'];

$check = mysqli_query($conn,"SELECT * FROM wishlist 
WHERE user_id='$user_id' AND destination_id='$destination_id'");

if(mysqli_num_rows($check)==0)
{
mysqli_query($conn,"INSERT INTO wishlist(user_id,destination_id)
VALUES('$user_id','$destination_id')");
}

header("Location: wishlist.php");

?>