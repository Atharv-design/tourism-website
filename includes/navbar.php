<?php
if (session_status() == PHP_SESSION_NONE)
{
    session_start();
}
?>

<nav class="navbar">

    <!-- LOGO -->
    <div class="logo">
        <a href="<?php echo $base_url; ?>">
            Travel100
        </a>
    </div>

    <!-- NAV LINKS -->
    <div class="nav-links">

        <?php if(isset($_SESSION['user_id'])){ ?>

            <a href="<?php echo $base_url; ?>">
                Home
            </a>

            <a href="<?php echo $base_url; ?>destinations/destinations_list.php">
                Destinations
            </a>

            <a href="<?php echo $base_url; ?>packages/packages_list.php">
                Packages
            </a>

            <!-- USER NAME DISPLAY -->
            <a href="<?php echo $base_url; ?>user/dashboard.php" style="color:gold;font-weight:600;">
                👤 <?php echo $_SESSION['user_name']; ?>
            </a>

            <!-- LOGOUT -->
            <a href="<?php echo $base_url; ?>auth/logout.php">
                Logout
            </a>

        <?php } else { ?>

            <a href="<?php echo $base_url; ?>">
                Home
            </a>

            <a href="<?php echo $base_url; ?>destinations/destinations_list.php">
                Destinations
            </a>

            <a href="<?php echo $base_url; ?>packages/packages_list.php">
                Packages
            </a>

            <!-- LOGIN -->
            <a href="<?php echo $base_url; ?>auth/login.php">
                Login
            </a>

            <!-- REGISTER -->
            <a href="<?php echo $base_url; ?>auth/register.php">
                Register
            </a>

        <?php } ?>

    </div>

</nav>