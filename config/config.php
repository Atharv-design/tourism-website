<?php

if (session_status() == PHP_SESSION_NONE) 
{
    session_start();
}

include(__DIR__ . "/database.php");

$site_name = "Travel100 — Explore the World";
$base_url = "http://localhost/travel100/";

?>