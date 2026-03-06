<?php 
include("../includes/header.php");
include("../config/config.php");

if(!isset($_GET['package_id'])){
    die("Invalid Access");
}

$package_id = $_GET['package_id'];

$query = mysqli_query($conn,"SELECT * FROM packages WHERE id='$package_id'");
$pkg = mysqli_fetch_assoc($query);

if(!$pkg){
    die("Package Not Found");
}

$price_per_night = $pkg['price'];
?>

<style>

/* WRAPPER */
.booking-wrapper{
max-width:1100px;
margin:120px auto;
padding:20px;
color:white;
}

/* GRID */
.booking-grid{
display:grid;
grid-template-columns:1.4fr 0.8fr;
gap:25px;
}

/* CARDS */
.booking-form-card,
.booking-summary-card{
background:linear-gradient(145deg,#020617,#04122b);
padding:30px;
border-radius:16px;
box-shadow:0 0 25px rgba(255,215,0,0.15);
}

/* SUMMARY STICKY */
.booking-summary-card{
position:sticky;
top:120px;
}

/* TITLES */
.booking-title{
color:gold;
font-size:20px;
margin-bottom:15px;
}

/* ROW */
.form-row{
display:grid;
grid-template-columns:1fr 1fr;
gap:15px;
margin-bottom:15px;
}

.form-full{
margin-bottom:15px;
}

/* INPUT */
.booking-input,
.booking-select{
width:100%;
padding:12px;
background:#020617;
border:1px solid rgba(255,215,0,0.3);
border-radius:8px;
color:white;
}

/* BUTTON */
.confirm-btn{
width:100%;
padding:14px;
background:linear-gradient(45deg,#FFD700,#ffcc00);
border:none;
border-radius:30px;
font-weight:bold;
cursor:pointer;
}

/* SUMMARY */
.summary-line{
display:flex;
justify-content:space-between;
margin-bottom:10px;
}

.summary-total{
display:flex;
justify-content:space-between;
margin-top:15px;
font-size:20px;
color:gold;
font-weight:bold;
}

/* COUPON */
.coupon-box{
display:flex;
gap:10px;
margin-top:15px;
}

.apply-btn{
background:gold;
border:none;
padding:8px 15px;
border-radius:20px;
cursor:pointer;
}

@media(max-width:900px){
.booking-grid{
grid-template-columns:1fr;
}
}

</style>


<div class="booking-wrapper">
<div class="booking-grid">


<!-- FORM -->
<div class="booking-form-card">

<form action="booking_process.php" method="POST">

<input type="hidden" name="package_id" value="<?php echo $pkg['id']; ?>">
<input type="hidden" id="price_per_night" value="<?php echo $price_per_night; ?>">
<input type="hidden" name="total_price" id="total_price">


<div class="booking-title">Guest Information</div>

<div class="form-row">
<input type="text" name="name" class="booking-input" placeholder="Full Name" required>
<input type="email" name="email" class="booking-input" placeholder="Email" required>
</div>

<div class="form-row">
<input type="text" name="phone" class="booking-input" placeholder="Mobile" required>
<input type="text" name="city" class="booking-input" placeholder="City" required>
</div>

<div class="form-full">
<input type="text" name="address" class="booking-input" placeholder="Address" required>
</div>

<div class="form-row">
<input type="date" name="checkin" id="checkin" class="booking-input" required>
<input type="date" name="checkout" id="checkout" class="booking-input" required>
</div>

<div class="form-row">
<select name="guests" class="booking-select">
<option value="1">1 Guest</option>
<option value="2">2 Guests</option>
<option value="3">3 Guests</option>
<option value="4">4 Guests</option>
</select>

<select name="rooms" id="rooms" class="booking-select">
<option value="1">1 Room</option>
<option value="2">2 Rooms</option>
<option value="3">3 Rooms</option>
</select>
</div>


<div class="booking-title">ID Proof</div>

<div class="form-row">
<select name="id_type" class="booking-select">
<option>Aadhar</option>
<option>Passport</option>
<option>Driving License</option>
</select>

<input type="text" name="id_number" class="booking-input" placeholder="ID Number">
</div>


<div class="booking-title">Payment Method</div>

<select name="payment_method" class="booking-select form-full">
<option value="Pay Now">Pay Now</option>
<option value="Pay at Hotel">Pay at Hotel</option>
<option value="UPI">UPI</option>
<option value="Card">Card</option>
</select>


<button type="submit" class="confirm-btn">
Confirm Booking
</button>

</form>

</div>



<!-- SUMMARY -->
<div class="booking-summary-card">

<div class="booking-title">Package Summary</div>

<div class="summary-line">
<span>Package</span>
<span><?php echo $pkg['package_name']; ?></span>
</div>

<div class="summary-line">
<span>Hotel</span>
<span><?php echo $pkg['hotel']; ?></span>
</div>

<div class="summary-line">
<span>Price/Night</span>
<span>₹<?php echo number_format($price_per_night); ?></span>
</div>

<hr>

<div class="summary-line">
<span>Subtotal</span>
<span id="subtotal">₹0</span>
</div>

<div class="summary-line">
<span>Tax (10%)</span>
<span id="tax">₹0</span>
</div>

<div class="summary-line">
<span>Discount</span>
<span id="discount">₹0</span>
</div>

<div class="summary-total">
<span>Total</span>
<span id="total">₹0</span>
</div>


<!-- COUPON -->
<div class="coupon-box">
<input type="text" id="coupon" class="booking-input" placeholder="Coupon Code">
<button type="button" class="apply-btn" onclick="applyCoupon()">Apply</button>
</div>

</div>

</div>
</div>



<script>

const pricePerNight = parseInt(document.getElementById("price_per_night").value);

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const rooms = document.getElementById("rooms");

let discountAmount = 0;


function calculatePrice(){

if(checkin.value && checkout.value){

let inDate = new Date(checkin.value);
let outDate = new Date(checkout.value);

let nights = (outDate - inDate) / (1000*60*60*24);

if(nights > 0){

let roomCount = parseInt(rooms.value);

let subtotal = nights * roomCount * pricePerNight;

let tax = subtotal * 0.10;

let total = subtotal + tax - discountAmount;

document.getElementById("subtotal").innerHTML="₹"+subtotal.toLocaleString();
document.getElementById("tax").innerHTML="₹"+tax.toLocaleString();
document.getElementById("discount").innerHTML="₹"+discountAmount.toLocaleString();
document.getElementById("total").innerHTML="₹"+total.toLocaleString();

document.getElementById("total_price").value=total;

}

}

}


function applyCoupon(){

let coupon=document.getElementById("coupon").value;

if(coupon=="LUXURY500"){
discountAmount=500;
alert("Coupon Applied: ₹500 OFF");
}
else{
discountAmount=0;
alert("Invalid Coupon");
}

calculatePrice();

}


checkin.addEventListener("change",calculatePrice);
checkout.addEventListener("change",calculatePrice);
rooms.addEventListener("change",calculatePrice);

</script>


<?php include("../includes/footer.php"); ?>