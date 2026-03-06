<?php
include("../config/config.php");

if($_SERVER['REQUEST_METHOD'] == "POST")
{

$email = mysqli_real_escape_string($conn, $_POST['email']);
$password = mysqli_real_escape_string($conn, $_POST['password']);

$query = mysqli_query($conn, "SELECT * FROM users WHERE email='$email'");

if(mysqli_num_rows($query) == 1)
{

$user = mysqli_fetch_assoc($query);

/* PASSWORD CHECK */

// if password hashed
if(password_verify($password, $user['password']))
{

$_SESSION['user_id'] = $user['id'];
$_SESSION['user_name'] = $user['name'];

header("Location: ../index.php");
exit();

}

// if password NOT hashed (fallback)
elseif($password == $user['password'])
{

$_SESSION['user_id'] = $user['id'];
$_SESSION['user_name'] = $user['name'];

header("Location: ../index.php");
exit();

}

else
{
echo "Wrong Password";
}

}
else
{
echo "User not found";
}

}
?>