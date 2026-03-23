/**
 * Crime Andreas - Страница Territories
 * Плавное появление контента + эффект "Карта преступности"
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
    
    const statNumbers = document.querySelectorAll('.stat-number');
    const targetValues = [23, 5, 12, null]; // 24/7 не анимируем
    
    const statsSection = document.querySelector('.stats-section');
    
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach((num, index) => {
                        const originalText = num.textContent;
                        if (originalText === '24/7') return;
                        const target = targetValues[index];
                        if (target) {
                            num.textContent = '0';
                            animateNumber(num, 0, target, 2000);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    }
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "ПУЛЬСИРУЮЩАЯ ТОЧКА НА КАРТЕ"
    // =========================
    
    // Добавляем пульсирующие точки на карту влияния
    const mapZones = document.querySelectorAll('.map-zone');
    
    mapZones.forEach((zone, index) => {
        const dot = document.createElement('div');
        dot.className = 'pulse-dot';
        dot.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${zone.style.borderLeftColor || '#8b0000'};
            border-radius: 50%;
            opacity: 0.7;
            animation: pulse 1.5s ease-out infinite;
            pointer-events: none;
            z-index: 10;
        `;
        
        // Случайное позиционирование внутри зоны
        const randomX = Math.random() * 80 + 10;
        const randomY = Math.random() * 80 + 10;
        dot.style.left = randomX + '%';
        dot.style.top = randomY + '%';
        dot.style.position = 'relative';
        dot.style.display = 'inline-block';
        dot.style.marginLeft = '10px';
        
        const zoneTitle = zone.querySelector('h4');
        if (zoneTitle) {
            zoneTitle.style.position = 'relative';
            zoneTitle.appendChild(dot);
        }
    });
    
    // Добавляем CSS для пульсации
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% {
                transform: scale(0.5);
                opacity: 0.8;
            }
            100% {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "ПРИЗРАЧНАЯ ТЕРРИТОРИЯ" (случайное мерцание зон)
    // =========================
    
    const districtCards = document.querySelectorAll('.district-card');
    
    function randomGlow() {
        const randomCard = districtCards[Math.floor(Math.random() * districtCards.length)];
        if (randomCard) {
            randomCard.style.transition = 'box-shadow 0.3s ease';
            randomCard.style.boxShadow = '0 0 20px rgba(139, 0, 0, 0.5)';
            setTimeout(() => {
                randomCard.style.boxShadow = '0 15px 25px -10px rgba(0,0,0,0.6)';
            }, 500);
        }
        setTimeout(randomGlow, 8000);
    }
    
    setTimeout(randomGlow, 3000);
    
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
        '.territories-hero, .stats-section, .districts-section, .influence-map, ' +
        '.district-card, .map-zone'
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
    
    const districtCardsList = document.querySelectorAll('.district-card');
    const mapZonesList = document.querySelectorAll('.map-zone');
    const statCardsList = document.querySelectorAll('.stat-card');
    
    function addHoverEffect(elements, translateY = '-5px', scale = '1') {
        elements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = `translateY(${translateY}) scale(${scale})`;
                this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    addHoverEffect(districtCardsList, '-5px', '1.01');
    addHoverEffect(mapZonesList, '-3px', '1.02');
    addHoverEffect(statCardsList, '-5px', '1.03');
    
    // =========================
    // АНИМАЦИЯ ДЛЯ ИЗОБРАЖЕНИЙ ПРИ НАВЕДЕНИИ
    // =========================
    
    const hoverImages = document.querySelectorAll('.district-image img');
    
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
    // ИЗЮМИНКА: ЭФФЕКТ "ЗАХВАТ ТЕРРИТОРИИ" (подсветка при клике)
    // =========================
    
    districtCardsList.forEach(card => {
        card.addEventListener('click', function(e) {
            // Не срабатывает если клик по ссылке внутри
            if (e.target.tagName === 'A') return;
            
            this.style.transition = 'all 0.3s ease';
            this.style.backgroundColor = 'rgba(139, 0, 0, 0.1)';
            this.style.borderColor = '#8b0000';
            
            setTimeout(() => {
                this.style.backgroundColor = '';
                this.style.borderColor = '';
            }, 500);
            
            // Выводим в консоль информацию о территории
            const districtName = this.querySelector('.district-header h3')?.textContent || 'Unknown';
            const controller = this.querySelector('.info-value')?.textContent || 'Unknown';
            console.log(`%c📍 TERRITORY INFO: ${districtName} | Controlled by: ${controller}`, 'color: #c40000; font-size: 11px;');
        });
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "СТАТИСТИКА ЖИВЫХ ДАННЫХ"
    // =========================
    
    // Обновляем статус территорий динамически (эффект живых данных)
    const statusElements = document.querySelectorAll('.info-value.status-stable, .info-value.status-tense, .info-value.status-war, .info-value.status-unstable');
    
    function updateStatuses() {
        const statuses = ['Stable', 'Tense', 'Active Warzone', 'Unstable'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Случайное обновление одного из статусов (эффект живых новостей)
        if (statusElements.length > 0 && Math.random() > 0.7) {
            const randomElement = statusElements[Math.floor(Math.random() * statusElements.length)];
            const oldText = randomElement.textContent;
            
            if (oldText !== 'Active Warzone') {
                randomElement.style.transition = 'color 0.3s ease';
                randomElement.style.color = '#ff6666';
                
                setTimeout(() => {
                    randomElement.style.color = '';
                }, 500);
                
                console.log(`%c⚠️ STATUS UPDATE: Territory status changed!`, 'color: #ff9900; font-size: 10px;');
            }
        }
    }
    
    // Обновляем статусы каждые 30 секунд
    setInterval(updateStatuses, 30000);
    
    // =========================
    // АНИМАЦИЯ ПЕЧАТИ ДЛЯ ЗАГОЛОВКА
    // =========================
    
    const heroTitle = document.querySelector('.hero-title');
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
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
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