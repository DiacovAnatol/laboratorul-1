<?php
/**
 * Crime Andreas - Registration Handler
 * Обработка регистрации пользователей
 */

header('Content-Type: application/json');

// Настройки подключения к базе данных
$host = 'localhost';
$dbname = 'crime_andreas';
$username = 'root';
$password = '';

try {
    // Подключение к MySQL
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Создание базы данных если не существует
    $pdo->exec("CREATE DATABASE IF NOT EXISTS $dbname");
    $pdo->exec("USE $dbname");
    
    // Создание таблицы пользователей
    $sql = "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        secret_code VARCHAR(100) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP NULL,
        is_active BOOLEAN DEFAULT TRUE
    )";
    $pdo->exec($sql);
    
    // Получение данных из формы
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $role = $_POST['role'] ?? 'user';
    $secret_code = !empty($_POST['secret_code']) ? trim($_POST['secret_code']) : null;
    
    // Валидация
    $errors = [];
    
    if (strlen($username) < 3 || strlen($username) > 20) {
        $errors[] = "Username must be 3-20 characters";
    }
    
    if (!preg_match('/^[a-zA-Z0-9_]+$/', $username)) {
        $errors[] = "Username can only contain letters, numbers and underscore";
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address";
    }
    
    if (strlen($password) < 6) {
        $errors[] = "Password must be at least 6 characters";
    }
    
    // Проверка на существование пользователя
    $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$username, $email]);
    
    if ($stmt->fetch()) {
        $errors[] = "Username or email already exists";
    }
    
    if (!empty($errors)) {
        echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
        exit;
    }
    
    // Хеширование пароля
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    
    // Вставка пользователя
    $stmt = $pdo->prepare("
        INSERT INTO users (username, email, password_hash, role, secret_code) 
        VALUES (?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([$username, $email, $password_hash, $role, $secret_code]);
    
    echo json_encode([
        'success' => true, 
        'message' => 'Registration successful! Redirecting to login...'
    ]);
    
} catch (PDOException $e) {
    echo json_encode([
        'success' => false, 
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?>