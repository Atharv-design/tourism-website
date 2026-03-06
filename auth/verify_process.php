<?php

include("../config/config.php");

$email=$_SESSION['verify_email'];
$otp=$_POST['otp'];

$query=mysqli_query($conn,"
SELECT * FROM users
WHERE email='$email' AND otp='$otp'
");

if(mysqli_num_rows($query)>0)
{

mysqli_query($conn,"
UPDATE users
SET is_verified=1
WHERE email='$email'
");

header("Location: login.php");

}
else
{
echo "Invalid OTP";
}

?>