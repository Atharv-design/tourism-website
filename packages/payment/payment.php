<?php

include("../../includes/session.php");
include("../../includes/header.php");
include("../../config/config.php");

$booking_id = $_GET['booking_id'];

$sql = "SELECT bookings.*, packages.name, packages.price
FROM bookings
JOIN packages ON bookings.package_id = packages.id
WHERE bookings.id='$booking_id'";

$result = mysqli_query($conn,$sql);
$row = mysqli_fetch_assoc($result);

?>

<h2>Payment Page</h2>

Package: <?php echo $row['name']; ?>

<br>

Amount: ₹<?php echo $row['price']; ?>

<br><br>

<form action="payment_process.php" method="POST">

<input type="hidden" name="booking_id" value="<?php echo $booking_id; ?>">

<input type="hidden" name="amount" value="<?php echo $row['price']; ?>">

Payment Method:<br>

<select name="payment_method">

<option>UPI</option>

<option>Credit Card</option>

<option>Debit Card</option>

<option>Net Banking</option>

</select>

<br><br>

<input type="submit" value="Pay Now">

</form>

<?php include("../../includes/footer.php"); ?>