<?php
session_start();
include(__DIR__ . "/../config/config.php");
?>

<!DOCTYPE html>

<html>

<head>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<meta charset="UTF-8">

<title><?php echo $site_name; ?></title>

<link rel="stylesheet" href="<?php echo $base_url; ?>css/style.css">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

</head>

<body>

<?php include("navbar.php"); ?>