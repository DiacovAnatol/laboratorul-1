/**
 * Crime Andreas - Главная страница
 * Визуальные эффекты
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // =========================
    // АНИМАЦИЯ ПЕЧАТАЮЩЕГОСЯ ТЕКСТА
    // =========================
    
    const texts = [
        "This archive documents criminal organizations operating across San Andreas.",
        "Federal investigation ongoing since 1997.",
        "Every corner has a story. Every story has a price.",
        "La Cosa Nostra • Russian Mafia • Street Gangs"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 60;
    
    const typingElement = document.getElementById('typing-text');
    
    if (typingElement) {
        function typeEffect() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 40;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 80;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 1500;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }
            
            setTimeout(typeEffect, typingSpeed);
        }
        
        setTimeout(typeEffect, 500);
    }
    
    // =========================
    // ПЛАВНАЯ ЗАГРУЗКА КАРТИНОК
    // =========================
    
    const newsImages = document.querySelectorAll('.news-image');
    
    newsImages.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
        }
    });
    
    // =========================
    // АНИМАЦИЯ ПРИ НАВЕДЕНИИ НА КАРТОЧКИ
    // =========================
    
    const orgCards = document.querySelectorAll('.org-card');
    const newsCards = document.querySelectorAll('.news-card');
    
    orgCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    newsCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // =========================
    // АНИМАЦИЯ ПРИ ПРОКРУТКЕ (FADE IN)
    // =========================
    
    const fadeElements = document.querySelectorAll('.welcome-section, .lat-news, .news-card');
    
    function checkFadeIn() {
        fadeElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight - 100;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', checkFadeIn);
    checkFadeIn();
    
    // =========================
    // АНИМАЦИЯ ДЛЯ КНОПКИ READ MORE
    // =========================
    
    const readMoreBtns = document.querySelectorAll('.read-more');
    
    readMoreBtns.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#c40000';
            this.style.transform = 'translateX(5px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#8b0000';
            this.style.transform = 'translateX(0)';
        });
    });
    
});

// =========================
// ЭФФЕКТ УПЛОТНЕНИЯ ШАПКИ ПРИ СКРОЛЛЕ
// =========================

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});