/**
 * Crime Andreas - Регистрация
 */

document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm_password');
    const termsCheckbox = document.getElementById('terms');
    const formMessage = document.getElementById('formMessage');
    
    // Валидация
    usernameInput.addEventListener('blur', function() {
        const username = this.value.trim();
        const errorSpan = document.getElementById('usernameError');
        
        if (username.length < 3) {
            errorSpan.textContent = 'Username must be at least 3 characters';
            this.classList.add('error');
        } else {
            errorSpan.textContent = '';
            this.classList.remove('error');
        }
    });
    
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
    
    // Отправка формы
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        formMessage.textContent = 'Processing...';
        formMessage.className = 'form-message';
        
        // Собираем данные вручную
        const formData = new URLSearchParams();
        formData.append('username', usernameInput.value.trim());
        formData.append('email', emailInput.value.trim());
        formData.append('password', passwordInput.value);
        formData.append('role', document.getElementById('role').value);
        formData.append('secret_code', document.getElementById('secret_code').value.trim());
        formData.append('terms', termsCheckbox.checked ? 'on' : 'off');
        
        try {
            const response = await fetch('http://localhost/crime-andreas/php/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                formMessage.textContent = result.message;
                formMessage.className = 'form-message success';
                form.reset();
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                formMessage.textContent = result.message;
                formMessage.className = 'form-message error';
            }
        } catch (error) {
            console.error('Error:', error);
            formMessage.textContent = 'Connection error: ' + error.message;
            formMessage.className = 'form-message error';
        }
    });
    
});