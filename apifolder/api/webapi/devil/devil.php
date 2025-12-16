<?php
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'selimdem_goagame');
define('DB_PASSWORD', 'selimdem_goagame');
define('DB_NAME', 'selimdem_goagame');

function getDBConnection() {
    $conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    return $conn;
}
?>
