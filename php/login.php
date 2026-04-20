<?php
/**
 * Crime Andreas - Login Handler
 * Аутентификация пользователя
 */

session_start();
header('Content-Type: application/json');

$host = 'localhost';
$dbname = 'crime_andreas';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $login = trim($_POST['username'] ?? '');
    $password_input = $_POST['password'] ?? '';
    $remember = isset($_POST['remember']);
    
    if (empty($login) || empty($password_input)) {
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields']);
        exit;
    }
    
    // Поиск пользователя по username или email
    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$login, $login]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
        exit;
    }
    
    // Проверка пароля
    if (!password_verify($password_input, $user['password_hash'])) {
        echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
        exit;
    }
    
    // Проверка активности аккаунта
    if (!$user['is_active']) {
        echo json_encode(['success' => false, 'message' => 'Account is disabled. Contact administrator.']);
        exit;
    }
    
    // Обновляем время последнего входа
    $stmt = $pdo->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);
    
    // Сохраняем данные в сессию
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['username'] = $user['username'];
    $_SESSION['email'] = $user['email'];
    $_SESSION['role'] = $user['role'];
    $_SESSION['logged_in'] = true;
    
    // Запоминаем пользователя (cookie на 30 дней)
    if ($remember) {
        $token = bin2hex(random_bytes(32));
        $expires = time() + (86400 * 30);
        
        // Сохраняем токен в базу
        $stmt = $pdo->prepare("UPDATE users SET remember_token = ? WHERE id = ?");
        $stmt->execute([$token, $user['id']]);
        
        setcookie('remember_token', $token, $expires, '/');
    }
    
    // Логируем вход
    $stmt = $pdo->prepare("INSERT INTO activity_logs (user_id, action, ip_address) VALUES (?, ?, ?)");
    $stmt->execute([$user['id'], 'login', $_SERVER['REMOTE_ADDR']]);
    
    echo json_encode([
        'success' => true, 
        'message' => 'Login successful! Redirecting...',
        'user' => [
            'username' => $user['username'],
            'role' => $user['role']
        ]
    ]);
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>