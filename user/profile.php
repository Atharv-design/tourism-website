<?php
include("../includes/header.php");
include("auth_check.php");
include("../config/config.php");

$user_id = $_SESSION['user_id'];

$query = mysqli_query($conn,"
SELECT * FROM users WHERE id='$user_id'
");

$user = mysqli_fetch_assoc($query);
?>

<style>
.profile-box{
max-width:600px;
margin:120px auto;
background:#04122b;
padding:30px;
border-radius:15px;
color:white;
}
input{
width:100%;
padding:10px;
margin-bottom:10px;
}
</style>

<div class="profile-box">

<h2>My Profile</h2>

<form action="update_profile.php" method="POST">

<input type="text" name="name"
value="<?php echo $user['name']; ?>">

<input type="email" name="email"
value="<?php echo $user['email']; ?>">

<input type="text" name="phone"
value="<?php echo $user['phone']; ?>">

<button type="submit">Update</button>

</form>

</div>

<?php include("../includes/footer.php"); ?>