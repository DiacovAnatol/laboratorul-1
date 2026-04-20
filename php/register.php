<?php
header('Content-Type: application/json');

// Включаем отображение ошибок для отладки
error_reporting(E_ALL);
ini_set('display_errors', 1);

$host = 'localhost';
$dbname = 'crime_andreas';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Получаем данные из POST
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password_input = $_POST['password'] ?? '';
    $role = $_POST['role'] ?? 'user';
    $secret_code = !empty($_POST['secret_code']) ? trim($_POST['secret_code']) : null;
    
    // Проверяем что данные пришли
    if (empty($username) || empty($email) || empty($password_input)) {
        echo json_encode(['success' => false, 'message' => 'All fields are required']);
        exit;
    }
    
    $errors = [];
    
    if (strlen($username) < 3) $errors[] = "Username must be at least 3 characters";
    if (!preg_match('/^[a-zA-Z0-9_]+$/', $username)) $errors[] = "Invalid characters in username";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email address";
    if (strlen($password_input) < 6) $errors[] = "Password must be at least 6 characters";
    
    // Проверка существования
    $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$username, $email]);
    if ($stmt->fetch()) {
        $errors[] = "Username or email already exists";
    }
    
    if (!empty($errors)) {
        echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
        exit;
    }
    
    $password_hash = password_hash($password_input, PASSWORD_DEFAULT);
    
    $stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash, role, secret_code) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$username, $email, $password_hash, $role, $secret_code]);
    
    echo json_encode(['success' => true, 'message' => 'Registration successful!']);
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>