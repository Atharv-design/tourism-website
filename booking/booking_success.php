<?php include("../includes/header.php"); ?>

<style>

.success-container{
max-width:600px;
margin:150px auto;
background:#020617;
padding:40px;
border-radius:20px;
color:white;
text-align:center;
box-shadow:0 0 40px gold;
}

.success-container h1{
color:gold;
}

.success-btn{
display:inline-block;
margin-top:20px;
background:gold;
color:black;
padding:12px 30px;
border-radius:30px;
text-decoration:none;
font-weight:bold;
}

</style>

<div class="success-container">

<h1>Booking Successful 🎉</h1>

<p>Your luxury room has been booked successfully.</p>

<a href="invoice.php?id=<?php echo $_GET['id']; ?>" class="success-btn">
View Invoice
</a>

</div>

<?php include("../includes/footer.php"); ?>