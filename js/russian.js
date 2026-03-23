/**
 * Crime Andreas - Страница Russian Mafia
 * Плавное появление контента + эффект "Криминальное досье"
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // =========================
    // ПЛАВНОЕ ПОЯВЛЕНИЕ СТРАНИЦЫ
    // =========================
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "КРИМИНАЛЬНОЕ ДОСЬЕ"
    // =========================
    
    // Добавляем красный штамп "CONFIDENTIAL" на страницу
    const mainContent = document.querySelector('main');
    if (mainContent && !document.querySelector('.stamp-confidential')) {
        const stamp = document.createElement('div');
        stamp.className = 'stamp-confidential';
        stamp.innerHTML = 'КОНФИДЕНЦИАЛЬНО<br>CONFIDENTIAL';
        stamp.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            font-family: 'Roboto Mono', monospace;
            font-size: 12px;
            font-weight: bold;
            color: rgba(139, 0, 0, 0.15);
            background: rgba(0, 0, 0, 0.5);
            padding: 8px 12px;
            border: 1px solid rgba(139, 0, 0, 0.3);
            border-radius: 4px;
            text-transform: uppercase;
            letter-spacing: 2px;
            transform: rotate(-15deg);
            z-index: 100;
            pointer-events: none;
            backdrop-filter: blur(2px);
            transition: opacity 0.5s ease;
            opacity: 0;
        `;
        document.body.appendChild(stamp);
        
        // Плавное появление штампа
        setTimeout(() => {
            stamp.style.opacity = '1';
        }, 1500);
    }
    
    // =========================
    // АНИМАЦИЯ ПЕЧАТАЮЩЕГОСЯ ТЕКСТА ДЛЯ ПЕРВЫХ АБЗАЦЕВ
    // =========================
    
    const firstParagraphs = document.querySelectorAll('.description-text p');
    let currentParagraphIndex = 0;
    let currentCharIndex = 0;
    let isTyping = false;
    
    if (firstParagraphs.length > 0) {
        // Скрываем все абзацы
        firstParagraphs.forEach(p => {
            const originalText = p.innerHTML;
            p.setAttribute('data-original', originalText);
            p.innerHTML = '';
            p.style.transition = 'opacity 0.3s ease';
        });
        
        function typeNextParagraph() {
            if (currentParagraphIndex >= firstParagraphs.length) return;
            
            const currentP = firstParagraphs[currentParagraphIndex];
            const originalText = currentP.getAttribute('data-original');
            
            if (currentCharIndex < originalText.length) {
                currentP.innerHTML = originalText.substring(0, currentCharIndex + 1);
                currentCharIndex++;
                setTimeout(typeNextParagraph, 20);
            } else {
                currentCharIndex = 0;
                currentParagraphIndex++;
                setTimeout(typeNextParagraph, 400);
            }
        }
        
        // Запускаем печать с задержкой
        setTimeout(typeNextParagraph, 800);
    }
    
    // =========================
    // ПЛАВНАЯ ЗАГРУЗКА КАРТИНОК
    // =========================
    
    const allImages = document.querySelectorAll('img');
    
    allImages.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // =========================
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ВСЕХ ЭЛЕМЕНТОВ
    // =========================
    
    const allContentElements = document.querySelectorAll(
        '.org-hero, .org-description, .org-structure, .org-activities, ' +
        '.key-figures, .related-gangs, .container, .description-text, ' +
        '.structure-content, .activities-content, .figures-grid, .gang-grid'
    );
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight - 100 && rect.bottom >= 100;
    }
    
    allContentElements.forEach(element => {
        if (!element.classList.contains('no-animation')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
    
    function revealElements() {
        allContentElements.forEach(element => {
            if (!element.classList.contains('no-animation') && isElementInViewport(element)) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    window.addEventListener('scroll', revealElements);
    window.addEventListener('resize', revealElements);
    setTimeout(revealElements, 200);
    
    // =========================
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ШАПКИ
    // =========================
    
    const header = document.querySelector('header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        header.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // =========================
    // ФИКСИРОВАННАЯ ШАПКА
    // =========================
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // =========================
    // АНИМАЦИЯ ДЛЯ КАРТОЧЕК ПРИ НАВЕДЕНИИ
    // =========================
    
    const figureCards = document.querySelectorAll('.figure-card');
    const gangCards = document.querySelectorAll('.gang-card');
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    
    function addHoverEffect(elements, translateY = '-5px') {
        elements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = `translateY(${translateY})`;
                this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
    
    addHoverEffect(figureCards, '-5px');
    addHoverEffect(gangCards, '-4px');
    addHoverEffect(imagePlaceholders, '-5px');
    
    // =========================
    // АНИМАЦИЯ ДЛЯ ИЗОБРАЖЕНИЙ ПРИ НАВЕДЕНИИ
    // =========================
    
    const hoverImages = document.querySelectorAll('.image-placeholder img');
    
    hoverImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.03)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // =========================
    // ЭФФЕКТ "СЕКРЕТНЫЙ ФАЙЛ" ДЛЯ ЗАГОЛОВКА HERO
    // =========================
    
    const heroTitle = document.querySelector('.org-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.style.opacity = '0';
        
        setTimeout(() => {
            let i = 0;
            heroTitle.textContent = '';
            heroTitle.style.opacity = '1';
            
            function typeHeroTitle() {
                if (i < originalText.length) {
                    heroTitle.textContent += originalText[i];
                    i++;
                    setTimeout(typeHeroTitle, 100);
                }
            }
            typeHeroTitle();
        }, 500);
    }
    
    // =========================
    // ЭФФЕКТ "БРАТВА" ДЛЯ ПОДЗАГОЛОВКА
    // =========================
    
    const heroSubtitle = document.querySelector('.org-subtitle');
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(10px)';
        heroSubtitle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 1800);
    }
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ КРОВАВОГО СЛЕДА ПРИ СКРОЛЛЕ
    // =========================
    
    let lastScrollY = 0;
    let trailCount = 0;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (Math.abs(currentScrollY - lastScrollY) > 200 && trailCount < 5) {
            const trail = document.createElement('div');
            trail.className = 'blood-trail';
            trail.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}px;
                top: ${currentScrollY + Math.random() * 200}px;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: rgba(139, 0, 0, 0.3);
                border-radius: 50%;
                pointer-events: none;
                z-index: 999;
                animation: fadeTrail 2s ease-out forwards;
            `;
            document.body.appendChild(trail);
            trailCount++;
            
            setTimeout(() => {
                trail.remove();
            }, 2000);
        }
        
        lastScrollY = currentScrollY;
    });
    
    // =========================
    // ДОБАВЛЯЕМ АНИМАЦИЮ ДЛЯ СЛЕДА В CSS
    // =========================
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeTrail {
            0% {
                opacity: 0.6;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(1.5);
            }
        }
    `;
    document.head.appendChild(style);
    
    // =========================
    // ЭФФЕКТ ПРИ НАВЕДЕНИИ НА РУССКИЕ ТЕРМИНЫ
    // =========================
    
    const russianTerms = document.querySelectorAll('.role');
    russianTerms.forEach(term => {
        term.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 10px #8b0000';
            this.style.transition = 'text-shadow 0.3s ease';
        });
        
        term.addEventListener('mouseleave', function() {
            this.style.textShadow = 'none';
        });
    });
    
    
    
});