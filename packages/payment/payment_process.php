<?php

include("../../includes/session.php");
include("../../config/config.php");

$booking_id = $_POST['booking_id'];
$amount = $_POST['amount'];
$method = $_POST['payment_method'];

$transaction_id = "TXN" . rand(100000,999999);

$sql = "INSERT INTO payments
(booking_id,amount,payment_method,payment_status,transaction_id)
VALUES
('$booking_id','$amount','$method','Success','$transaction_id')";

mysqli_query($conn,$sql);

mysqli_query($conn,"UPDATE bookings SET status='Paid' WHERE id='$booking_id'");

header("Location: payment_success.php");

?>