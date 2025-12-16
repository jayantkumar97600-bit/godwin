<?php
header("Content-Type: application/json");

$servername = "localhost";
$username = "selimdem_goagame";
$password = "selimdem_goagame";
$dbname = "selimdem_goagame";

// Create a new PDO instance
try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

// Logging function
function createLogger($endpoint, $message)
{
    $logDir = __DIR__ . "/log";
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    $filename = $logDir . "/{$endpoint}-" . date('Y-m-d') . ".log";
    file_put_contents($filename, json_encode($message) . PHP_EOL, FILE_APPEND);
}

// Endpoint: getUserBalance
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['endpoint'] === 'getUserBalance') {
    $userId = $_GET['userId'] ?? null;

    if (!$userId) {
        echo json_encode(["error" => "Missing userId"]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT money FROM users WHERE phone = ?");
        $stmt->execute([$userId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$result) {
            echo json_encode(["error" => "User not found"]);
        } else {
            echo json_encode(["balance" => $result['money']]);
        }

        createLogger('getUserBalance', ["Incoming request" => $_GET, "Outgoing response" => $result]);
    } catch (PDOException $e) {
        echo json_encode(["error" => "Failed to fetch balance"]);
    }
}

// Helper function for database transactions
function executeTransaction($pdo, $queries)
{
    try {
        $pdo->beginTransaction();

        foreach ($queries as $query) {
            $stmt = $pdo->prepare($query['sql']);
            $stmt->execute($query['params']);
        }

        $pdo->commit();
    } catch (Exception $e) {
        $pdo->rollBack();
        echo json_encode(["error" => $e->getMessage()]);
        exit;
    }
}

// Endpoint: bet
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['endpoint'] === 'bet') {
    $userId = $_POST['userId'] ?? null;
    $betAmount = $_POST['betAmount'] ?? null;
    $winloseAmount = $_POST['winloseAmount'] ?? null;

    if (!$userId || $betAmount === null || $winloseAmount === null) {
        echo json_encode(["error" => "Missing parameter"]);
        exit;
    }

    try {
        // Fetch current balance
        $stmt = $pdo->prepare("SELECT money FROM users WHERE phone = ?");
        $stmt->execute([$userId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$result) {
            echo json_encode(["error" => "User not found"]);
            exit;
        }

        $newBalance = $result['money'] - $betAmount + $winloseAmount;

        // Update balance
        executeTransaction($pdo, [
            [
                'sql' => "UPDATE users SET money = ? WHERE phone = ?",
                'params' => [$newBalance, $userId]
            ]
        ]);

        echo json_encode(["newBalance" => $newBalance]);
        createLogger('bet', ["Incoming request" => $_POST, "Outgoing response" => ["newBalance" => $newBalance]]);
    } catch (Exception $e) {
        echo json_encode(["error" => "Transaction failed"]);
    }
}

// Endpoint: sessionBet
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['endpoint'] === 'sessionBet') {
    $userId = $_POST['userId'] ?? null;
    $betAmount = $_POST['betAmount'] ?? null;
    $winloseAmount = $_POST['winloseAmount'] ?? null;
    $sessionId = $_POST['sessionId'] ?? null;
    $type = $_POST['type'] ?? null;

    if (!$userId || $betAmount === null || $winloseAmount === null || $sessionId === null || $type === null) {
        echo json_encode(["error" => "Missing parameter"]);
        exit;
    }

    try {
        // Fetch current balance
        $stmt = $pdo->prepare("SELECT money FROM users WHERE phone = ?");
        $stmt->execute([$userId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$result) {
            echo json_encode(["error" => "User not found"]);
            exit;
        }

        $newBalance = $type === 1 ? $result['money'] - $betAmount : $result['money'] + $winloseAmount;

        // Update balance
        executeTransaction($pdo, [
            [
                'sql' => "UPDATE users SET money = ? WHERE phone = ?",
                'params' => [$newBalance, $userId]
            ]
        ]);

        echo json_encode(["newBalance" => $newBalance]);
        createLogger('sessionBet', ["Incoming request" => $_POST, "Outgoing response" => ["newBalance" => $newBalance]]);
    } catch (Exception $e) {
        echo json_encode(["error" => "Transaction failed"]);
    }
}

// Define other endpoints (cancelBet, cancelSessionBet) with similar structure
?>
