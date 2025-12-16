<?php
$host = 'localhost';
$dbname = 'selimdem_goagame';
$username = 'selimdem_goagame';
$password = 'selimdem_goagame';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Could not connect to the database: " . $e->getMessage());
}
?>
