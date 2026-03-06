<?php
include("../includes/header.php");
include("auth_check.php");
include("../config/config.php");

$user_id = $_SESSION['user_id'];

$query = mysqli_query($conn,"
SELECT COUNT(*) as total FROM bookings WHERE user_id='$user_id'
");

$data = mysqli_fetch_assoc($query);
?>

<style>
.dashboard-container{
max-width:1100px;
margin:120px auto;
color:white;
}

.card-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:20px;
}

.card{
background:linear-gradient(145deg,#020617,#04122b);
padding:25px;
border-radius:15px;
box-shadow:0 0 20px rgba(255,215,0,0.2);
}

.card h3{
color:gold;
}

.card a{
color:white;
text-decoration:none;
display:block;
margin-top:10px;
}
</style>

<div class="dashboard-container">

<h1>Welcome, <?php echo $_SESSION['user_name']; ?> 👋</h1>

<div class="card-grid">

<div class="card">
<h3>Total Bookings</h3>
<p><?php echo $data['total']; ?></p>
<a href="bookings.php">View Bookings →</a>
</div>

<div class="card">
<h3>My Profile</h3>
<a href="profile.php">Edit Profile →</a>
</div>

</div>

</div>

<?php include("../includes/footer.php"); ?>