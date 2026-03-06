<?php

include("../../includes/session.php");
include("../../includes/header.php");
include("../../config/config.php");

$user_id = $_SESSION['user_id'];

$sql = "SELECT reviews.*, destinations.name
FROM reviews
JOIN destinations ON reviews.destination_id = destinations.id
WHERE reviews.user_id='$user_id'";

$result = mysqli_query($conn,$sql);

?>

<h2>My Reviews</h2>

<table border="1">

<tr>
<th>Destination</th>
<th>Rating</th>
<th>Review</th>
<th>Action</th>
</tr>

<?php

while($row=mysqli_fetch_assoc($result))
{

?>

<tr>

<td><?php echo $row['name']; ?></td>

<td><?php echo $row['rating']; ?></td>

<td><?php echo $row['review']; ?></td>

<td>
<a href="delete_review.php?id=<?php echo $row['id']; ?>">
Delete
</a>
</td>

</tr>

<?php
}

?>

</table>

<?php include("../../includes/footer.php"); ?>