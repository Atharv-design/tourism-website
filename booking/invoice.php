<?php
include("../includes/header.php");
include("../config/config.php");

if(!isset($_GET['id'])){
die("Invalid Invoice");
}

$booking_id = $_GET['id'];

// get booking
$query = mysqli_query($conn,"
SELECT bookings.*, packages.package_name, packages.hotel, packages.price
FROM bookings
JOIN packages ON bookings.package_id = packages.id
WHERE bookings.id='$booking_id'
");

$data = mysqli_fetch_assoc($query);

if(!$data){
die("Invoice not found");
}
?>

<style>

.invoice-container{
max-width:800px;
margin:120px auto;
background:linear-gradient(145deg,#020617,#04122b);
padding:40px;
border-radius:20px;
color:white;
box-shadow:0 0 30px rgba(255,215,0,0.3);
}

.invoice-title{
color:gold;
font-size:32px;
margin-bottom:25px;
}

.invoice-row{
margin-bottom:12px;
font-size:16px;
}

.price-box{
margin-top:25px;
padding:20px;
background:#020617;
border-radius:10px;
}

.total{
font-size:22px;
color:gold;
font-weight:bold;
}

</style>

<div class="invoice-container">

<div class="invoice-title">Invoice</div>

<div class="invoice-row">
<b>Package:</b> <?php echo $data['package_name']; ?>
</div>

<div class="invoice-row">
<b>Hotel:</b> <?php echo $data['hotel']; ?>
</div>

<div class="invoice-row">
<b>Name:</b> <?php echo $data['name']; ?>
</div>

<div class="invoice-row">
<b>City:</b> <?php echo $data['city']; ?>
</div>

<div class="invoice-row">
<b>Country:</b> <?php echo $data['country']; ?>
</div>

<div class="invoice-row">
<b>Guests:</b> <?php echo $data['guests']; ?>
</div>

<div class="invoice-row">
<b>Rooms:</b> <?php echo $data['rooms']; ?>
</div>

<div class="invoice-row">
<b>Travel Date:</b> <?php echo $data['travel_date']; ?>
</div>

<div class="invoice-row">
<b>Payment Method:</b> <?php echo $data['payment_method']; ?>
</div>

<div class="price-box">

<div class="invoice-row">
<b>Package Price:</b> ₹<?php echo number_format($data['price']); ?>
</div>

<div class="invoice-row total">
<b>Total Paid:</b> ₹<?php echo number_format($data['total_price']); ?>
</div>

</div>

</div>

<?php include("../includes/footer.php"); ?>