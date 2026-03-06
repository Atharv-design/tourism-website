<?php

include("../includes/session.php");
include("../includes/header.php");

?>

<h2>User Dashboard</h2>

Welcome <?php echo $_SESSION['user_name']; ?>

<br><br>

<a href="../destinations/destinations_list.php">
View Destinations
</a>

<br><br>

<a href="bookings/my_bookings.php">
My Bookings
</a>

<br><br>

<a href="wishlist/wishlist.php">
My Wishlist
</a>

<br><br>

<a href="profile.php">
My Profile
</a>

<br><br>

<a href="../auth/logout.php">
Logout
</a>

<?php include("../includes/footer.php"); ?>