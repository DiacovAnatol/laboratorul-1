/**
 * Crime Andreas - Страница Gangs
 * Плавное появление контента + эффект "Уличная графика"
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
    // ИЗЮМИНКА: ЭФФЕКТ "ГРАФФИТИ-ТЕГ" ПРИ СКРОЛЛЕ
    // =========================
    
    let lastScrollY = 0;
    let graffitiCount = 0;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (Math.abs(currentScrollY - lastScrollY) > 150 && graffitiCount < 8) {
            const graffiti = document.createElement('div');
            const tags = ['BALLA', 'GROVE', 'VAGOS', 'LS', 'WESTSIDE', 'EASTSIDE', '187', 'LBC'];
            const randomTag = tags[Math.floor(Math.random() * tags.length)];
            const colors = ['#9b4d96', '#4d9b6e', '#d4af37', '#8b0000'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            
            graffiti.textContent = randomTag;
            graffiti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 80 + 10}%;
                top: ${currentScrollY + Math.random() * 300}px;
                font-family: 'Montserrat', monospace;
                font-size: ${Math.random() * 30 + 20}px;
                font-weight: 900;
                color: ${randomColor};
                opacity: ${Math.random() * 0.3 + 0.1};
                transform: rotate(${Math.random() * 30 - 15}deg);
                pointer-events: none;
                z-index: 999;
                white-space: nowrap;
                animation: fadeGraffiti 3s ease-out forwards;
                text-shadow: 2px 2px 0 rgba(0,0,0,0.5);
            `;
            document.body.appendChild(graffiti);
            graffitiCount++;
            
            setTimeout(() => {
                graffiti.remove();
            }, 3000);
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Добавляем CSS для анимации граффити
    const graffitiStyle = document.createElement('style');
    graffitiStyle.textContent = `
        @keyframes fadeGraffiti {
            0% {
                opacity: 0.3;
                transform: rotate(${Math.random() * 30 - 15}deg) translateY(0);
            }
            50% {
                opacity: 0.6;
            }
            100% {
                opacity: 0;
                transform: rotate(${Math.random() * 30 - 15}deg) translateY(-50px);
            }
        }
    `;
    document.head.appendChild(graffitiStyle);
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "СПРЕЙ" ПРИ НАВЕДЕНИИ НА ЛОГОТИПЫ
    // =========================
    
    const gangHeaders = document.querySelectorAll('.gang-header');
    
    gangHeaders.forEach(header => {
        header.addEventListener('mouseenter', function(e) {
            const spray = document.createElement('div');
            spray.className = 'spray-effect-cursor';
            spray.style.cssText = `
                position: fixed;
                left: ${e.clientX - 50}px;
                top: ${e.clientY - 50}px;
                width: 100px;
                height: 100px;
                background: radial-gradient(circle, rgba(139,0,0,0.3) 0%, transparent 70%);
                pointer-events: none;
                z-index: 1000;
                animation: sprayFade 0.5s ease-out forwards;
                border-radius: 50%;
            `;
            document.body.appendChild(spray);
            
            setTimeout(() => {
                spray.remove();
            }, 500);
        });
    });
    
    // Добавляем анимацию спрея
    const sprayStyle = document.createElement('style');
    sprayStyle.textContent = `
        @keyframes sprayFade {
            0% {
                opacity: 0.8;
                transform: scale(0.5);
            }
            100% {
                opacity: 0;
                transform: scale(1.5);
            }
        }
    `;
    document.head.appendChild(sprayStyle);
    
    // =========================
    // ИЗЮМИНКА: АНИМАЦИЯ ЦВЕТОВЫХ ПЕРЕХОДОВ (RGB ЭФФЕКТ)
    // =========================
    
    const gangTitles = document.querySelectorAll('.gang-title h2');
    
    function rgbEffect(element, colors) {
        let colorIndex = 0;
        setInterval(() => {
            if (element.matches(':hover')) {
                element.style.color = colors[colorIndex % colors.length];
                colorIndex++;
            } else {
                element.style.color = '';
            }
        }, 300);
    }
    
    // Для каждой банды свой набор цветов
    const ballasTitle = document.querySelector('.purple .gang-title h2');
    const familiesTitle = document.querySelector('.green .gang-title h2');
    const vagosTitle = document.querySelector('.yellow .gang-title h2');
    
    if (ballasTitle) rgbEffect(ballasTitle, ['#b57fb3', '#9b4d96', '#c06cba', '#8a3f84']);
    if (familiesTitle) rgbEffect(familiesTitle, ['#7fb57f', '#4d9b6e', '#9bc49b', '#3d7a56']);
    if (vagosTitle) rgbEffect(vagosTitle, ['#d4af37', '#f4c542', '#e6c45e', '#c9a82b']);
    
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
        '.gangs-hero, .intro-section, .gangs-showcase, .territory-map, .culture-section, ' +
        '.gang-feature, .gang-header, .gang-content, .culture-card, .zone'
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
    
    const gangFeatures = document.querySelectorAll('.gang-feature');
    const cultureCards = document.querySelectorAll('.culture-card');
    const zones = document.querySelectorAll('.zone');
    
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
    
    addHoverEffect(gangFeatures, '-5px');
    addHoverEffect(cultureCards, '-5px');
    addHoverEffect(zones, '-3px');
    
    // =========================
    // АНИМАЦИЯ ДЛЯ ИЗОБРАЖЕНИЙ ПРИ НАВЕДЕНИИ
    // =========================
    
    const hoverImages = document.querySelectorAll('.image-frame img');
    
    hoverImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "УЛИЧНАЯ БАЙКА" (случайная цитата при клике)
    // =========================
    
    const streetQuotes = [
        "Purple all day, every day.",
        "Grove Street for life!",
        "East Side, where the sun rises.",
        "Colors don't lie.",
        "Respect is everything.",
        "The streets never forget.",
        "One love, one family.",
        "Homies over everything.",
        "From the block to the top.",
        "You rep your set or you get set."
    ];
    
    const gangCards = document.querySelectorAll('.gang-feature');
    
    gangCards.forEach((card, index) => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.tagName === 'IMG') return;
            
            const randomQuote = streetQuotes[Math.floor(Math.random() * streetQuotes.length)];
            const quoteDiv = document.createElement('div');
            quoteDiv.textContent = `"${randomQuote}"`;
            quoteDiv.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: #1a1a1a;
                color: #c40000;
                font-family: 'Montserrat', monospace;
                font-size: 14px;
                padding: 10px 20px;
                border-left: 4px solid;
                border-radius: 0 4px 4px 0;
                z-index: 1000;
                animation: quoteFade 3s ease-out forwards;
                white-space: nowrap;
                box-shadow: 0 5px 20px rgba(0,0,0,0.5);
                letter-spacing: 1px;
            `;
            
            // Устанавливаем цвет рамки в зависимости от банды
            if (card.querySelector('.gang-header.purple')) {
                quoteDiv.style.borderLeftColor = '#9b4d96';
                quoteDiv.style.color = '#b57fb3';
            } else if (card.querySelector('.gang-header.green')) {
                quoteDiv.style.borderLeftColor = '#4d9b6e';
                quoteDiv.style.color = '#7fb57f';
            } else if (card.querySelector('.gang-header.yellow')) {
                quoteDiv.style.borderLeftColor = '#d4af37';
                quoteDiv.style.color = '#d4af37';
            }
            
            document.body.appendChild(quoteDiv);
            
            setTimeout(() => {
                quoteDiv.remove();
            }, 3000);
        });
    });
    
    // Добавляем анимацию для цитат
    const quoteStyle = document.createElement('style');
    quoteStyle.textContent = `
        @keyframes quoteFade {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
            15% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            85% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
        }
    `;
    document.head.appendChild(quoteStyle);
    
    // =========================
    // АНИМАЦИЯ ПЕЧАТИ ДЛЯ ЗАГОЛОВКА HERO
    // =========================
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalHTML = heroTitle.innerHTML;
        heroTitle.style.opacity = '0';
        
        setTimeout(() => {
            heroTitle.innerHTML = '';
            heroTitle.style.opacity = '1';
            let i = 0;
            const fullText = 'STREETGANGS';
            
            function typeTitle() {
                if (i < fullText.length) {
                    if (i < 6) {
                        heroTitle.innerHTML = fullText.substring(0, i + 1) + '<span></span>';
                    } else {
                        heroTitle.innerHTML = 'STREET<span>' + fullText.substring(6, i + 1) + '</span>';
                    }
                    i++;
                    setTimeout(typeTitle, 100);
                } else {
                    heroTitle.innerHTML = 'STREET<span>GANGS</span>';
                }
            }
            typeTitle();
        }, 500);
    }
    
    // =========================
    // ЭФФЕКТ ДЛЯ ПОДЗАГОЛОВКА
    // =========================
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(10px)';
        heroSubtitle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 1800);
    }
    
    
    
});