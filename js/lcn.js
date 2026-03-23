/**
 * Crime Andreas - Страница La Cosa Nostra
 * Плавное появление контента + эффект "Мафиозное досье"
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
    // ИЗЮМИНКА: ЭФФЕКТ "КОЛЬЦО МАФИИ"
    // =========================
    
    // Добавляем эффект "кольцо" при наведении на заголовок
    const orgTitle = document.querySelector('.org-title');
    if (orgTitle) {
        orgTitle.addEventListener('mouseenter', function() {
            const ring = document.createElement('div');
            ring.className = 'mafia-ring';
            ring.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 300px;
                height: 300px;
                border: 2px solid rgba(139, 0, 0, 0.5);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: ringExpand 1s ease-out forwards;
            `;
            document.body.appendChild(ring);
            
            setTimeout(() => {
                ring.remove();
            }, 1000);
        });
    }
    
    // Добавляем CSS анимацию для кольца
    const styleRing = document.createElement('style');
    styleRing.textContent = `
        @keyframes ringExpand {
            0% {
                width: 0px;
                height: 0px;
                opacity: 0.8;
                border-width: 4px;
            }
            100% {
                width: 400px;
                height: 400px;
                opacity: 0;
                border-width: 1px;
            }
        }
    `;
    document.head.appendChild(styleRing);
    
    // =========================
    // АНИМАЦИЯ ПОЯВЛЕНИЯ ИЕРАРХИИ (ЭФФЕКТ "ОМЕРТА")
    // =========================
    
    const hierarchyItems = document.querySelectorAll('.hierarchy-list li');
    
    hierarchyItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = `opacity 0.3s ease, transform 0.3s ease`;
        
        // Анимация при наведении на родительский блок
        const structureSection = document.querySelector('.org-structure');
        if (structureSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateX(0)';
                        }, index * 150);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            observer.observe(item);
        }
    });
    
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
        '.related-gangs, .container, .description-text, .structure-content, ' +
        '.activities-content, .gang-grid'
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
    
    addHoverEffect(gangCards, '-5px');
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
    // ИЗЮМИНКА: ЭФФЕКТ "ОМЕРТА" - ПРИ НАВЕДЕНИИ НА РОЛИ
    // =========================
    
    const roles = document.querySelectorAll('.role');
    
    roles.forEach(role => {
        role.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 10px #8b0000';
            this.style.transition = 'text-shadow 0.3s ease';
            
            // Добавляем подсказку на итальянском
            const originalText = this.textContent;
            let italianText = '';
            
            switch(originalText) {
                case 'Boss (Don)':
                    italianText = 'Il Capo — The Chief';
                    break;
                case 'Underboss':
                    italianText = 'Il Sottocapo — Second in Command';
                    break;
                case 'Consigliere':
                    italianText = 'Il Consigliere — The Advisor';
                    break;
                case 'Caporegime (Capo)':
                    italianText = 'Il Capodecina — Head of Ten';
                    break;
                case 'Soldiers (Soldati)':
                    italianText = 'I Soldati — The Soldiers';
                    break;
                case 'Associates':
                    italianText = 'Gli Associati — Connected';
                    break;
                default:
                    italianText = 'Omertà — Code of Silence';
            }
            
            // Создаем всплывающую подсказку
            const tooltip = document.createElement('div');
            tooltip.className = 'mafia-tooltip';
            tooltip.textContent = italianText;
            tooltip.style.cssText = `
                position: absolute;
                background: #1a1a1a;
                color: #c40000;
                font-size: 12px;
                font-family: 'Inter', monospace;
                padding: 5px 12px;
                border-left: 3px solid #8b0000;
                border-radius: 0 4px 4px 0;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                opacity: 0;
                transform: translateX(-10px);
                transition: opacity 0.2s ease, transform 0.2s ease;
                box-shadow: 0 2px 10px rgba(0,0,0,0.5);
            `;
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = rect.top + window.scrollY + 'px';
            tooltip.style.left = rect.right + 15 + 'px';
            
            document.body.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateX(0)';
            }, 10);
            
            this.addEventListener('mouseleave', function onLeave() {
                tooltip.style.opacity = '0';
                setTimeout(() => tooltip.remove(), 200);
                this.removeEventListener('mouseleave', onLeave);
            });
        });
        
        role.addEventListener('mouseleave', function() {
            this.style.textShadow = 'none';
        });
    });
    
    // =========================
    // ЭФФЕКТ "СИЦИЛИЙСКИЙ ЗАКАТ" ДЛЯ HERO
    // =========================
    
    const heroSection = document.querySelector('.org-hero');
    if (heroSection) {
        heroSection.style.transition = 'box-shadow 0.5s ease';
        
        setInterval(() => {
            heroSection.style.boxShadow = '0 0 30px rgba(139, 0, 0, 0.3)';
            setTimeout(() => {
                heroSection.style.boxShadow = '0 0 10px rgba(139, 0, 0, 0.1)';
            }, 1000);
        }, 3000);
    }
    
    // =========================
    // АНИМАЦИЯ ПЕЧАТИ ДЛЯ ЗАГОЛОВКА
    // =========================
    
    const heroTitle = document.querySelector('.org-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.style.opacity = '0';
        
        setTimeout(() => {
            let i = 0;
            heroTitle.textContent = '';
            heroTitle.style.opacity = '1';
            
            function typeTitle() {
                if (i < originalText.length) {
                    heroTitle.textContent += originalText[i];
                    i++;
                    setTimeout(typeTitle, 80);
                }
            }
            typeTitle();
        }, 500);
    }
    
    // =========================
    // ЭФФЕКТ ДЛЯ ПОДЗАГОЛОВКА
    // =========================
    
    const heroSubtitle = document.querySelector('.org-subtitle');
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(10px)';
        heroSubtitle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 1500);
    }
    
    
});