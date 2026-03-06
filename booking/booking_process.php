<?php
include("../config/config.php");

if($_SERVER['REQUEST_METHOD']=="POST")
{

$package_id     = $_POST['package_id'];
$name           = $_POST['name'];
$email          = $_POST['email'];
$phone          = $_POST['phone'];
$address        = $_POST['address'];
$city           = $_POST['city'];
$country        = $_POST['country'];
$checkin        = $_POST['checkin'];
$checkout       = $_POST['checkout'];
$guests         = $_POST['guests'];
$rooms          = $_POST['rooms'];
$id_type        = $_POST['id_type'];
$id_number      = $_POST['id_number'];
$payment_method = $_POST['payment_method'];
$total_price    = $_POST['total_price'];


// insert booking
$sql = "INSERT INTO bookings 
(package_id, name, address, city, country, guests, rooms, id_type, id_number, payment_method, total_price, travel_date, status) 

VALUES 

('$package_id','$name','$address','$city','$country','$guests','$rooms','$id_type','$id_number','$payment_method','$total_price','$checkin','Confirmed')";


$result = mysqli_query($conn,$sql);

if($result)
{

$booking_id = mysqli_insert_id($conn);

// redirect to success page
header("Location: booking_success.php?id=".$booking_id);
exit();

}
else
{
echo "Booking Failed";
}

}
?>