<?php

include("../../includes/session.php");
include("../../includes/header.php");
include("../../config/config.php");

$user_id = $_SESSION['user_id'];

$sql = "SELECT wishlist.id, destinations.name
FROM wishlist
JOIN destinations ON wishlist.destination_id = destinations.id
WHERE wishlist.user_id='$user_id'";

$result = mysqli_query($conn,$sql);

?>

<h2>My Wishlist</h2>

<table border="1">

<tr>
<th>Destination</th>
<th>Action</th>
</tr>

<?php

while($row = mysqli_fetch_assoc($result))
{

?>

<tr>

<td><?php echo $row['name']; ?></td>

<td>
<a href="remove_from_wishlist.php?id=<?php echo $row['id']; ?>">
Remove
</a>
</td>

</tr>

<?php
}
?>

</table>

<?php include("../../includes/footer.php"); ?>