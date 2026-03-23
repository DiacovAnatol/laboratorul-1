/**
 * Crime Andreas - Страница новостей
 * Плавное появление всего контента
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // =========================
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ВСЕЙ СТРАНИЦЫ
    // =========================
    
    // Скрываем body до полной загрузки
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    // Показываем страницу после загрузки
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // =========================
    // ПЛАВНАЯ ЗАГРУЗКА КАРТИНОК С ЭФФЕКТОМ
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
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ВСЕХ ЭЛЕМЕНТОВ ПРИ СКРОЛЛЕ
    // =========================
    
    // Выбираем все элементы, которые должны появляться плавно
    const allContentElements = document.querySelectorAll(
        '.featured-article, .related-articles, .article-paragraph, ' +
        '.article-image, .quote-block, .side-image, .text-content, ' +
        '.related-card, .hero-section, .news-hero'
    );
    
    // Функция проверки видимости элемента
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight - 100 && rect.bottom >= 100;
    }
    
    // Применяем начальные стили ко всем элементам
    allContentElements.forEach(element => {
        if (!element.classList.contains('no-animation')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
    
    // Функция появления видимых элементов
    function revealElements() {
        allContentElements.forEach(element => {
            if (!element.classList.contains('no-animation') && isElementInViewport(element)) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Запускаем проверку при загрузке и при скролле
    window.addEventListener('scroll', revealElements);
    window.addEventListener('resize', revealElements);
    
    // Небольшая задержка для первого появления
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
    // ЭФФЕКТ УПЛОТНЕНИЯ ШАПКИ ПРИ СКРОЛЛЕ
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
    
    const relatedCards = document.querySelectorAll('.related-card');
    
    relatedCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // =========================
    // АНИМАЦИЯ ДЛЯ ИЗОБРАЖЕНИЙ ПРИ НАВЕДЕНИИ
    // =========================
    
    const hoverImages = document.querySelectorAll('.article-image img, .side-image img');
    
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
    // ПЛАВНОЕ ПОЯВЛЕНИЕ ЦИТАТЫ
    // =========================
    
    const quoteBlock = document.querySelector('.quote-block');
    if (quoteBlock) {
        quoteBlock.style.opacity = '0';
        quoteBlock.style.transform = 'scale(0.98)';
        quoteBlock.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        const quoteObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                    quoteObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        quoteObserver.observe(quoteBlock);
    }
    
});