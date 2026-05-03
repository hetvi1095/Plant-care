<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plant_care";

// Connect to database
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $user_name = $_POST['user_name'] ?? '';
    $user_email = $_POST['user_email'] ?? '';
    $plant_category = $_POST['selected_plant_category'] ?? '';
    $plant_name = $_POST['selected_plant_name'] ?? '';
    $plan = $_POST['plan'] ?? '';

    if ($user_name && $user_email && $plant_category && $plant_name && $plan) {

        $payment_status = "pending";
        $subscription_date = date("Y-m-d");
        $subscription_time = date("H:i:s");

        $stmt = $conn->prepare("INSERT INTO subscriptions 
            (user_name, user_email, selected_plant_category, selected_plant_name, subscription_plan, payment_status, subscription_date, subscription_time) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

        if(!$stmt){
            die("Prepare failed: " . $conn->error);
        }

        $stmt->bind_param(
            "ssssssss", 
            $user_name, 
            $user_email, 
            $plant_category, 
            $plant_name, 
            $plan,
            $payment_status,
            $subscription_date,
            $subscription_time
        );

        if ($stmt->execute()) { 
            echo "success"; 
        } else { 
            echo "Database error: " . $stmt->error; 
        }

        $stmt->close();

    } else {
        echo "Please fill all details!";
    }
}

$conn->close();
?>