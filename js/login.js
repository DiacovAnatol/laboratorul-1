/**
 * Crime Andreas - Логин
 * Валидация и отправка данных
 */

document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const formMessage = document.getElementById('formMessage');
    
    // Валидация при вводе
    usernameInput.addEventListener('blur', function() {
        if (this.value.trim().length < 2) {
            document.getElementById('usernameError').textContent = 'Enter your username or email';
            this.classList.add('error');
        } else {
            document.getElementById('usernameError').textContent = '';
            this.classList.remove('error');
        }
    });
    
    passwordInput.addEventListener('blur', function() {
        if (this.value.length < 1) {
            document.getElementById('passwordError').textContent = 'Enter your password';
            this.classList.add('error');
        } else {
            document.getElementById('passwordError').textContent = '';
            this.classList.remove('error');
        }
    });
    
    // Отправка формы
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        if (usernameInput.value.trim().length < 2) {
            document.getElementById('usernameError').textContent = 'Enter your username or email';
            usernameInput.classList.add('error');
            isValid = false;
        }
        
        if (passwordInput.value.length < 1) {
            document.getElementById('passwordError').textContent = 'Enter your password';
            passwordInput.classList.add('error');
            isValid = false;
        }
        
        if (!isValid) return;
        
        const formData = new FormData(form);
        
        try {
            const response = await fetch('../php/login.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                formMessage.textContent = result.message;
                formMessage.className = 'form-message success';
                
                // Перенаправление на главную через 1.5 секунды
                setTimeout(() => {
                    window.location.href = '../index.html';
                }, 1500);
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