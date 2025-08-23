<?php
/**
 * Accepts post values from the JavaScript post request defined in kiosk-keywords.js triggered by the selection of a term.
 * Appends the supplied Object ID, Accession Number, AAT term, and subject ID, along with the timestamp for the new
 * entry. The $CSV_FILE defines the location for the file.
 * 
 * Additionally, if the PHP server is set up for sending mail, you can uncomment the email code, put in the email
 * address you wish to have receive emails, and you will receive an email in addition to adding to the file.
 * 
 * This PHP file could live on the kiosk if it is configured to run PHP or could be run on a separate server. You would 
 * only need to update the kiosk-keywords.js file to point to that new server location, replacing the 
 * /php/save-keywords.php with the alternate server location.
 * 
 */


$CSV_FILE = "/opt/keyword-suggestions.csv";

if(isset($_POST["oid"])) {
    $oid = $_POST["oid"];
    $an = $_POST["an"];
    $term = $_POST["term"];
    $subjectid = $_POST["sid"];
    $now = date("Y-m-d H:i:s");
    
    
    $entry = "$now,$oid,$an,$term,$subjectid\n";
    
    file_put_contents($CSV_FILE, $entry, FILE_APPEND | LOCK_EX);
    
    // if you would like to receive an email for each entry, uncomment (requires PHP to be configured for sending mail
    /*
    $to      = 'youremail@example.com';
    $subject = 'new keyword suggestion';
    $message = "Object ID: $oid\n Accession No: $an\n AAT Subject ID: $subjectid\n AAT Term: $term\n\n";
    $headers = array(
        'From' => 'webmaster@example.com',
        'Reply-To' => 'webmaster@example.com',
        'X-Mailer' => 'PHP/' . phpversion()
    );
    
    mail($to, $subject, $message, $headers);
    */
}
    
?>