<?php
include("../includes/header.php");
include("auth_check.php");
include("../config/config.php");

$user_id = $_SESSION['user_id'];

$query = mysqli_query($conn,"
SELECT bookings.*, packages.package_name, packages.hotel
FROM bookings
JOIN packages ON bookings.package_id = packages.id
WHERE bookings.user_id='$user_id'
ORDER BY bookings.id DESC
");
?>

<style>
.container{
max-width:1100px;
margin:120px auto;
color:white;
}

.booking-card{
background:#04122b;
padding:20px;
margin-bottom:15px;
border-radius:12px;
}
</style>

<div class="container">

<h1>My Bookings</h1>

<?php while($row=mysqli_fetch_assoc($query)){ ?>

<div class="booking-card">

<h3><?php echo $row['package_name']; ?></h3>

Hotel: <?php echo $row['hotel']; ?><br>

Guests: <?php echo $row['guests']; ?><br>

Rooms: <?php echo $row['rooms']; ?><br>

Total: ₹<?php echo number_format($row['total_price']); ?><br>

Status: <?php echo $row['status']; ?><br>

<a href="/travel100/booking/invoice.php?id=<?php echo $row['id']; ?>">
View Invoice
</a>

</div>

<?php } ?>

</div>

<?php include("../includes/footer.php"); ?>