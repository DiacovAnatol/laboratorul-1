/**
 * Crime Andreas - Регистрация
 * Валидация формы и отправка данных
 */

document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm_password');
    const termsCheckbox = document.getElementById('terms');
    const formMessage = document.getElementById('formMessage');
    
    // =========================
    // ВАЛИДАЦИЯ ПОЛЕЙ
    // =========================
    
    // Валидация username
    usernameInput.addEventListener('blur', function() {
        const username = this.value.trim();
        const errorSpan = document.getElementById('usernameError');
        
        if (username.length < 3) {
            errorSpan.textContent = 'Username must be at least 3 characters';
            this.classList.add('error');
        } else if (username.length > 20) {
            errorSpan.textContent = 'Username must be less than 20 characters';
            this.classList.add('error');
        } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            errorSpan.textContent = 'Only letters, numbers and underscore allowed';
            this.classList.add('error');
        } else {
            errorSpan.textContent = '';
            this.classList.remove('error');
        }
    });
    
    // Валидация email
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        const errorSpan = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            errorSpan.textContent = 'Please enter a valid email address';
            this.classList.add('error');
        } else {
            errorSpan.textContent = '';
            this.classList.remove('error');
        }
    });
    
    // Индикатор сложности пароля
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strengthDiv = document.getElementById('passwordStrength');
        let strength = 0;
        
        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        strengthDiv.className = 'password-strength';
        
        if (strength <= 2) {
            strengthDiv.classList.add('weak');
        } else if (strength <= 4) {
            strengthDiv.classList.add('medium');
        } else {
            strengthDiv.classList.add('strong');
        }
        
        // Проверка подтверждения
        if (confirmInput.value) {
            checkPasswordMatch();
        }
    });
    
    function checkPasswordMatch() {
        const password = passwordInput.value;
        const confirm = confirmInput.value;
        const errorSpan = document.getElementById('confirmError');
        
        if (password !== confirm) {
            errorSpan.textContent = 'Passwords do not match';
            confirmInput.classList.add('error');
            return false;
        } else {
            errorSpan.textContent = '';
            confirmInput.classList.remove('error');
            return true;
        }
    }
    
    confirmInput.addEventListener('input', checkPasswordMatch);
    
    // =========================
    // ОТПРАВКА ФОРМЫ
    // =========================
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Проверяем все поля
        let isValid = true;
        
        if (usernameInput.value.trim().length < 3) {
            document.getElementById('usernameError').textContent = 'Username required (min 3 chars)';
            usernameInput.classList.add('error');
            isValid = false;
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            document.getElementById('emailError').textContent = 'Valid email required';
            emailInput.classList.add('error');
            isValid = false;
        }
        
        if (passwordInput.value.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
            passwordInput.classList.add('error');
            isValid = false;
        }
        
        if (!checkPasswordMatch()) {
            isValid = false;
        }
        
        if (!termsCheckbox.checked) {
            formMessage.textContent = 'You must agree to the Terms of Service';
            formMessage.className = 'form-message error';
            isValid = false;
        }
        
        if (!isValid) return;
        
        // Отправка данных
        const formData = new FormData(form);
        
        try {
            const response = await fetch('../php/register.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                formMessage.textContent = result.message;
                formMessage.className = 'form-message success';
                form.reset();
                
                // Перенаправление через 2 секунды
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                formMessage.textContent = result.message;
                formMessage.className = 'form-message error';
            }
        } catch (error) {
            formMessage.textContent = 'Connection error. Please try again.';
            formMessage.className = 'form-message error';
        }
    });
    
});