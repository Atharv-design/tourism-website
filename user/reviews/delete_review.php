<?php

include("../../includes/session.php");
include("../../config/config.php");

$id = $_GET['id'];

mysqli_query($conn,"DELETE FROM reviews WHERE id='$id'");

header("Location: my_reviews.php");

?>