<?php include("../includes/header.php"); ?>

<style>
.auth-container{
max-width:400px;
margin:120px auto;
background:#04122b;
padding:30px;
border-radius:15px;
}
</style>

<div class="auth-container">

<h2 style="color:gold;">Enter OTP</h2>

<form action="verify_process.php" method="POST">

<input type="text" name="otp"
placeholder="Enter OTP"
class="auth-input"
required>

<button class="auth-btn">Verify</button>

</form>

</div>

<?php include("../includes/footer.php"); ?>