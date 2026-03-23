/**
 * Crime Andreas - Страница FBI
 * Плавное появление всего контента и анимация счетчиков
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // =========================
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ВСЕЙ СТРАНИЦЫ
    // =========================
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // =========================
    // АНИМАЦИЯ СЧЕТЧИКОВ (ЦИФРЫ)
    // =========================
    
    function animateNumber(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = currentValue;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end;
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Находим все счетчики и запускаем анимацию при появлении
    const statNumbers = document.querySelectorAll('.stat-number');
    const targetValues = [47, 12, 6, 24]; // Целевые значения
    
    // Создаем наблюдатель за появлением секции статистики
    const statsSection = document.querySelector('.stats-section');
    
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach((num, index) => {
                        const originalText = num.textContent;
                        // Сохраняем оригинальное значение для 24/7
                        if (originalText === '24/7') {
                            return;
                        }
                        const target = targetValues[index];
                        num.textContent = '0';
                        animateNumber(num, 0, target, 2000);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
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
        '.fbi-hero, .stats-section, .case-file, .related-cases, ' +
        '.file-header, .file-body, .info-panel, .investigation-text, ' +
        '.evidence-box, .intel-bulletin, .surveillance-grid, .agent-signature'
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
    
    const statCards = document.querySelectorAll('.stat-card');
    const caseCards = document.querySelectorAll('.case-card');
    const surveillanceCards = document.querySelectorAll('.surveillance-card');
    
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
    
    addHoverEffect(statCards, '-5px');
    addHoverEffect(caseCards, '-3px');
    addHoverEffect(surveillanceCards, '-5px');
    
    // =========================
    // АНИМАЦИЯ ДЛЯ ИЗОБРАЖЕНИЙ ПРИ НАВЕДЕНИИ
    // =========================
    
    const hoverImages = document.querySelectorAll('.surveillance-card img');
    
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
    // ЭФФЕКТ ПЕЧАТИ ДЛЯ ЗАГОЛОВКА
    // =========================
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        heroTitle.style.opacity = '0';
        
        setTimeout(() => {
            let i = 0;
            heroTitle.innerHTML = '';
            heroTitle.style.opacity = '1';
            
            function typeTitle() {
                if (i < originalText.length) {
                    heroTitle.innerHTML = originalText.substring(0, i + 1);
                    i++;
                    setTimeout(typeTitle, 50);
                }
            }
            typeTitle();
        }, 500);
    }
    
    // =========================
    // АНИМАЦИЯ ДЛЯ БЕЙДЖА FBI
    // =========================
    
    const fbiBadge = document.querySelector('.fbi-badge');
    if (fbiBadge) {
        fbiBadge.style.opacity = '0';
        fbiBadge.style.transform = 'scale(0.9)';
        fbiBadge.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            fbiBadge.style.opacity = '1';
            fbiBadge.style.transform = 'scale(1)';
        }, 300);
    }
    
    
});