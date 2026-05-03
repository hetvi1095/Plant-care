<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer.php';
require 'SMTP.php';
require 'Exception.php';

// Database connection
$conn = new mysqli("localhost", "root", "", "plant_care");
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

// Get POST data
$txn_id = $_POST['transaction_id'] ?? '';
$txn_time = $_POST['transaction_time'] ?? '';
$amount = $_POST['payment_amount'] ?? '';

$name  = $_POST['user_name'] ?? '';
$to    = $_POST['user_email'] ?? '';
$plant = $_POST['selected_plant_name'] ?? '';
$plan  = $_POST['subscription_plan'] ?? '';

if ($txn_id && $txn_time && $name && $to && $plant && $plan) {

    $start_date = date("Y-m-d");
    $end_date   = date("Y-m-d", strtotime("+30 days"));

    // Insert subscription into database
    $stmt = $conn->prepare("INSERT INTO subscriptions 
      (user_name, user_email, selected_plant_name, subscription_plan, transaction_id, payment_time, payment_amount, payment_status, start_date, end_date) 
      VALUES (?, ?, ?, ?, ?, ?, ?, 'paid', ?, ?)");
    $stmt->bind_param("sssssssss", $name, $to, $plant, $plan, $txn_id, $txn_time, $amount, $start_date, $end_date);

    if ($stmt->execute()) {

        // Send confirmation email
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host       = 'smtp.gmail.com';
            $mail->SMTPAuth   = true;
            
            $mail->Username   = 'prajapatihetvi71@gmail.com';        // Gmail
            $mail->Password   = 'aytngswfymtztqkt';   // Gmail App Password
            $mail->SMTPSecure = 'tls';
            $mail->Port       = 587;

            $mail->setFrom('prajapatihetvi71@gmail.com', 'Plant Care Team');
            $mail->addAddress($to, $name);

            $mail->isHTML(true);
            $mail->Subject = "Subscription Successful";
            $mail->Body = "
<html>
<body style='font-family: Arial, sans-serif; line-height:1.6; color:#333;'>
<p>Hello <b>$name</b>,</p>
<p>🎉 Your subscription has been successfully activated!</p>
<h3>Subscription Details:</h3>
<ul>
<li>🌿 <b>Plant Name:</b> $plant</li>
<li>📦 <b>Plan:</b> $plan</li>
<li>⏳ <b>Duration:</b> 30 Days</li>
<li>📅 <b>Start Date:</b> $start_date</li>
<li>📅 <b>End Date:</b> $end_date</li>
</ul>
<hr>
<p>🌱 Your first reminder: Water your $plant today and keep it in sunlight for healthy growth.</p>
<p>Thank you for choosing our Plant Care Service 🌿<br>Best Regards,<br>Plant Care Team</p>
</body>
</html>
";

            $mail->send();
            echo "success | mail sent";

        } catch (Exception $e) {
    echo "Mail Error: " . $mail->ErrorInfo;
}

    } else {
        echo "error: database insert failed";
    }

    $stmt->close();

} else {
    echo "error: missing required fields";
}

$conn->close();
?>