<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Note: PHPMailer folder is inside the public folder
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// Allow CORS for development
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON data from the request body
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid JSON data"]);
        exit;
    }

    $name = strip_tags(trim($data["name"]));
    $email = filter_var(trim($data["email"]), FILTER_SANITIZE_EMAIL);
    $company = strip_tags(trim($data["company"]));
    $requirement = strip_tags(trim($data["requirement"]));
    $message = strip_tags(trim($data["message"]));

    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(["message" => "Please complete all required fields."]);
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'support.bluecloudsoftech@gmail.com'; 
        $mail->Password   = 'yrqf dpmn fcqy yigp'; 
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // Recipients
        $mail->setFrom('support.bluecloudsoftech@gmail.com', 'Teknoryx Contact Form');
        $mail->addAddress('support.bluecloudsoftech@gmail.com'); 
        $mail->addAddress('contact@teknoryx.com');

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New Inquiry from Teknoryx Website: " . $name;
        $mail->Body    = "
            <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; background-color: #000; color: #fff;'>
                <h2 style='color: #00d084;'>New Inquiry from Teknoryx</h2>
                <p style='border-bottom: 1px solid #222; padding-bottom: 10px; color: #aaa;'>You have received a new message from the contact form on your website.</p>
                <div style='padding: 20px 0;'>
                    <p><strong>Name:</strong> <span style='color: #fff;'>{$name}</span></p>
                    <p><strong>Email:</strong> <span style='color: #fff;'>{$email}</span></p>
                    <p><strong>Company:</strong> <span style='color: #fff;'>{$company}</span></p>
                    <p><strong>Requirement:</strong> <span style='color: #fff;'>{$requirement}</span></p>
                    <p><strong>Message:</strong><br><span style='color: #fff;'>{$message}</span></p>
                </div>
                <p style='font-size: 12px; color: #555; border-top: 1px solid #222; padding-top: 10px;'>This email was sent automatically from the Teknoryx Contact System.</p>
            </div>
        ";

        $mail->send();
        echo json_encode(["message" => "Your message has been sent successfully! Our team will reach out soon."]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["message" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed"]);
}
?>
