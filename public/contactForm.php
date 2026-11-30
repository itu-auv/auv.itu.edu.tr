<?php

if(isset($_POST['submit'])) {
    $returnURL = $_POST['returnURL'];
    // Only allow redirecting back to our own contact pages (prevents open redirect)
    $allowedReturnURLs = array('contact.php', 'iletisim.php');
    if (!in_array($returnURL, $allowedReturnURLs, true)) {
        $returnURL = 'contact.php';
    }

    $name = $_POST['name'];

    $subject = $_POST['subject'];

    $mailFrom = $_POST['mail'];
    // Remove line breaks so the visitor cannot add extra mail headers (e.g. Bcc) via the From header
    $mailFrom = str_replace(array("\r", "\n"), '', $mailFrom);

    $message = $_POST['message'];

    $mailTo = "auv@itu.edu.tr";
    $headers = "From: ". $mailFrom . "\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8";
    $txt = "You have received an e-mail sent by ".$name." from AUV Website".".\n\n".$message;


    // Encode the subject so Turkish characters display correctly in all mail clients
    mail($mailTo, '=?UTF-8?B?' . base64_encode($subject) . '?=', $txt, $headers);
    header("Location: ".$returnURL."?processSuccess");

}else{
    echo 'Error sending message please go back';
}





?>