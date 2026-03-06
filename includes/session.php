<?php

include(__DIR__ . "/../config/config.php");

if(!isset($_SESSION['user_id']))
{
header("Location: /travel100/auth/login.php");
exit();
}

?>