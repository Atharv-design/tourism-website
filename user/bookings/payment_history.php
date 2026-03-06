<?php

include("../../includes/session.php");
include("../../includes/header.php");
include("../../config/config.php");

$sql = "SELECT payments.*, packages.name
FROM payments
JOIN bookings ON payments.booking_id = bookings.id
JOIN packages ON bookings.package_id = packages.id";

$result = mysqli_query($conn,$sql);

?>

<h2>Payment History</h2>

<table border="1">

<tr>
<th>Package</th>
<th>Amount</th>
<th>Status</th>
<th>Transaction</th>
</tr>

<?php

while($row = mysqli_fetch_assoc($result))
{

?>

<tr>

<td><?php echo $row['name']; ?></td>

<td>₹<?php echo $row['amount']; ?></td>

<td><?php echo $row['payment_status']; ?></td>

<td><?php echo $row['transaction_id']; ?></td>

</tr>

<?php
}
?>

</table>

<?php include("../../includes/footer.php"); ?>