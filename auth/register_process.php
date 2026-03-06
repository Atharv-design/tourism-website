<?php

include("../config/config.php");

require '../PHPMailer/PHPMailer-master/src/PHPMailer.php';
require '../PHPMailer/PHPMailer-master/src/SMTP.php';
require '../PHPMailer/PHPMailer-master/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;


// GET FORM DATA
$name = mysqli_real_escape_string($conn, $_POST['name']);
$email = mysqli_real_escape_string($conn, $_POST['email']);
$phone = mysqli_real_escape_string($conn, $_POST['phone']);
$password = password_hash($_POST['password'], PASSWORD_DEFAULT);


// GENERATE OTP
$otp = rand(100000,999999);


// ✅ CHECK IF EMAIL ALREADY EXISTS (SAFE FIX)
$check = mysqli_query($conn,"SELECT id FROM users WHERE email='$email'");

if(mysqli_num_rows($check) > 0)
{
    echo "<script>
    alert('Email already registered. Please login.');
    window.location.href='login.php';
    </script>";
    exit();
}


// INSERT USER WITH OTP
$insert = mysqli_query($conn,"
INSERT INTO users (name,email,phone,password,otp,is_verified)
VALUES ('$name','$email','$phone','$password','$otp','0')
");

if(!$insert)
{
    echo "Database Error: " . mysqli_error($conn);
    exit();
}


// SEND OTP EMAIL
$mail = new PHPMailer(true);

try
{

$mail->isSMTP();

$mail->Host = 'smtp.gmail.com';

$mail->SMTPAuth = true;


// ⚠️ PUT YOUR REAL GMAIL HERE
$mail->Username = 'atharvgupta790@gmail.com';


// APP PASSWORD (YOU ALREADY CREATED)
$mail->Password = 'yomh snkk zelk ghjb';


$mail->SMTPSecure = 'tls';

$mail->Port = 587;


// SET FROM
$mail->setFrom('atharvgupta790@gmail.com','Travel100');

$mail->addAddress($email,$name);

$mail->isHTML(true);

$mail->Subject = 'Travel100 OTP Verification';

$mail->Body = "
<div style='font-family:Poppins;padding:20px'>
<h2>Welcome to Travel100 ✨</h2>
<p>Your OTP Code:</p>
<h1 style='color:gold'>$otp</h1>
<p>This OTP is valid for verification.</p>
</div>
";

$mail->send();


// STORE EMAIL IN SESSION
$_SESSION['verify_email'] = $email;


// REDIRECT TO OTP PAGE
header("Location: verify_otp.php");

}
catch(Exception $e)
{
echo "Mailer Error: {$mail->ErrorInfo}";
}

?>