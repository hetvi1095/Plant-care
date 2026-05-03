<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plant_care";

// Connect
$conn = new mysqli($servername, $username, $password, $dbname);
if($conn->connect_error){
    die("Connection failed: " . $conn->connect_error);
}

// Get all subscriptions (latest first)
$result = $conn->query("SELECT * FROM subscriptions ORDER BY id DESC");

echo "<h1>All Subscriptions</h1>";
echo "<table border='1' cellpadding='10'>";
echo "<tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Plant Category</th>
        <th>Plant Name</th>
        <th>Plan</th>
        <th>Date</th>
        <th>Time</th>
        <th>Txn Id</th>
        <th>Payment Amt</th>
        <th>Payment Time</th>
        <th>Payment Status</th>
        <th>Start Date</th>
        <th>End Date</th>
      </tr>";

while($row = $result->fetch_assoc()){
    echo "<tr>
<td>".$row['id']."</td>
<td>".$row['user_name']."</td>
<td>".$row['user_email']."</td>
<td>".$row['selected_plant_category']."</td>
<td>".$row['selected_plant_name']."</td>
<td>".$row['subscription_plan']."</td>
<td>".$row['subscription_date']."</td>
<td>".($row['subscription_time'] ?? 'Not Recorded')."</td>
<td>".$row['transaction_id']."</td>
<td>".$row['payment_amount']."</td>
<td>".$row['payment_time']."</td>
<td>".$row['payment_status']."</td>
<td>".$row['start_date']."</td>
<td>".$row['end_date']."</td>
</tr>";
}
echo "</table>";

$conn->close();
?>
