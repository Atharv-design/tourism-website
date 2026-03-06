<?php

include("../../includes/session.php");
include("../../config/config.php");

if(isset($_GET['id']))
{
    $id = $_GET['id'];

    mysqli_query($conn,"DELETE FROM wishlist WHERE id='$id'");
}

header("Location: wishlist.php");

exit();

?>