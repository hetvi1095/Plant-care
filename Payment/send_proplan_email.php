<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer.php';
require 'SMTP.php';
require 'Exception.php';

// Demo user details
$userEmail = 'prajapatihetvi71@gmail.com'; // demo email
$plant = 'Black Rose';
$plan = 'Pro';

// Day 1 detailed task for Pro Plan
$day1_task = "
💧 Water ~500 ml at the base (avoid leaves/flowers, keep soil moist).<br>
🌞 Indirect sunlight 4-6 hours/day (morning best).<br>
🌿 Add 2-3 tsp organic compost to topsoil.<br>
🧴 Neem oil spray schedule noted for next 15 days.<br>
🥣 Baking soda spray schedule noted for next 10 days.<br>
🧄 Garlic spray schedule noted for next month.<br>
📝 Home remedies: coffee powder near roots, banana peel for potassium, slightly acidic soil.<br>
🌎 International/National Tips: Avoid direct afternoon sun in tropics; keep indoors 18–25°C in cold countries; Indian tip: use cow dung compost.<br>
⏰ Smart Reminder: Water today & track sunlight and soil moisture.
";

// PHPMailer setup
$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'prajapatihetvi71@gmail.com';
    $mail->Password = 'rabekotvnkxhauyo';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('prajapatihetvi71@gmail.com', 'Plant Care Assistant');
    $mail->addAddress($userEmail);

    $mail->isHTML(true);
    $mail->Subject = "Day 1 Reminder ";

    $mail->Body = "
    <div style='font-family: Arial, sans-serif; max-width:600px; margin:auto; border:2px solid #4CAF50; padding:20px; border-radius:10px; background:#f0fff0;'>
        <h2 style='color:#2E8B57;'>🌹 Day 1 Reminder</h2>
        <p>Hello! This is your <b>Day 1 care reminder</b> for your <b>$plant</b> under the <b>$plan</b> plan.</p>
        <h3 style='color:#4CAF50;'>Today’s Tasks & Tips:</h3>
        <ul style='font-size:16px; line-height:1.6;'>
            <li>$day1_task</li>
        </ul>
        <p style='font-style:italic; color:#555;'>Following these steps will ensure your Black Rose grows healthy and blooms beautifully! 🌹</p>
        <hr style='border:1px dashed #4CAF50;'>
        <p style='color:gray; font-size:12px;'>Thank you for using <b>Plant Care Assistant</b> 🌱</p>
    </div>
    ";

    $mail->send();
    echo "Demo Day 1 Pro Plan reminder for Black Rose sent successfully! Check your inbox.";

} catch (Exception $e) {
    echo "Email could not be sent. Error: {$mail->ErrorInfo}";
}
?>