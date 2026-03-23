/**
 * Crime Andreas - Страница Timeline
 * Плавное появление контента + эффект "Историческая хроника"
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
    // ИЗЮМИНКА: ЭФФЕКТ "СТАРАЯ КИНОПЛЕНКА" (линия времени анимируется)
    // =========================
    
    const timelineContainer = document.querySelector('.timeline-container');
    if (timelineContainer) {
        // Добавляем эффект мерцания для линии времени
        const timelineLine = document.createElement('div');
        timelineLine.className = 'timeline-glow';
        timelineLine.style.cssText = `
            position: absolute;
            left: 120px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: linear-gradient(180deg, #8b0000, #c40000, #8b0000);
            box-shadow: 0 0 10px rgba(139, 0, 0, 0.5);
            animation: timelinePulse 2s ease-in-out infinite;
            z-index: 1;
        `;
        timelineContainer.style.position = 'relative';
        timelineContainer.appendChild(timelineLine);
    }
    
    // Добавляем анимацию пульсации линии
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes timelinePulse {
            0%, 100% {
                opacity: 0.6;
                box-shadow: 0 0 5px rgba(139, 0, 0, 0.3);
            }
            50% {
                opacity: 1;
                box-shadow: 0 0 20px rgba(139, 0, 0, 0.8);
            }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "СТАРЫЕ НОВОСТИ" (печать дат с эффектом)
    // =========================
    
    const timelineYears = document.querySelectorAll('.timeline-year');
    
    timelineYears.forEach((year, index) => {
        const originalText = year.textContent;
        year.style.opacity = '0';
        year.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            year.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            year.style.opacity = '1';
            year.style.transform = 'translateX(0)';
        }, index * 150);
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "ИСТОРИЧЕСКИЙ СВИТОК" (разворачивание контента)
    // =========================
    
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        const content = item.querySelector('.timeline-content');
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateX(20px)';
            content.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            content.style.opacity = '1';
                            content.style.transform = 'translateX(0)';
                        }, index * 100);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(content);
        }
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "КРОВАВЫЕ КАПЛИ" (для драматических событий)
    // =========================
    
    const dramaticEvents = ['1997', '2002', '2005'];
    
    timelineYears.forEach(year => {
        const yearText = year.textContent;
        if (dramaticEvents.includes(yearText)) {
            const bloodDrop = document.createElement('div');
            bloodDrop.className = 'blood-drop';
            bloodDrop.style.cssText = `
                position: absolute;
                right: -15px;
                top: 50%;
                transform: translateY(-50%);
                width: 8px;
                height: 8px;
                background: #8b0000;
                border-radius: 50%;
                animation: drip 2s ease-in-out infinite;
                box-shadow: 0 0 5px rgba(139, 0, 0, 0.8);
            `;
            year.style.position = 'relative';
            year.appendChild(bloodDrop);
        }
    });
    
    // Добавляем анимацию капель
    const dripStyle = document.createElement('style');
    dripStyle.textContent = `
        @keyframes drip {
            0%, 100% {
                transform: translateY(-50%) scale(1);
                opacity: 0.6;
            }
            50% {
                transform: translateY(-30%) scale(1.2);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(dripStyle);
    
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
        '.timeline-hero, .timeline-section, .timeline-item'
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
    
    const timelineItemsList = document.querySelectorAll('.timeline-item');
    
    timelineItemsList.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const year = this.querySelector('.timeline-year');
            const content = this.querySelector('.timeline-content');
            
            if (year) {
                year.style.textShadow = '0 0 10px #8b0000';
                year.style.transition = 'text-shadow 0.3s ease';
            }
            if (content) {
                content.style.transform = 'translateX(10px)';
                content.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const year = this.querySelector('.timeline-year');
            const content = this.querySelector('.timeline-content');
            
            if (year) {
                year.style.textShadow = 'none';
            }
            if (content) {
                content.style.transform = 'translateX(0)';
            }
        });
    });
    
    // =========================
    // ИЗЮМИНКА: ЭФФЕКТ "ХРОНИКЕР" (интерактивная подсказка с деталями)
    // =========================
    
    const eventDetails = {
        '1997': 'Moskvich\'s arrest triggered the biggest power vacuum in San Andreas history.',
        '1998': 'Little Petersburg became the new headquarters for Eastern European organized crime.',
        '1999': 'The Forelli-Sindacco war lasted 8 months. Forelli emerged victorious.',
        '2000': 'Temporary alliance that would eventually crumble in 2004.',
        '2001': 'Known as the "Six Months of Peace" — the calm before the storm.',
        '2002': 'The Voronov-Uralsky conflict continues to this day.',
        '2003': 'Cartel presence changed the drug trade dynamics permanently.',
        '2004': 'Russian Mafia attempted to expand into Forelli territory. Failed.',
        '2005': 'Three bodies found in Torrington. Case remains unsolved.',
        '2006': 'Current status: Active investigations by federal authorities.'
    };
    
    const timelineYearsList = document.querySelectorAll('.timeline-year');
    
    timelineYearsList.forEach(year => {
        const yearText = year.textContent;
        const detail = eventDetails[yearText];
        
        if (detail) {
            year.style.cursor = 'help';
            year.setAttribute('data-detail', detail);
            
            year.addEventListener('mouseenter', function(e) {
                const tooltip = document.createElement('div');
                tooltip.className = 'detail-tooltip';
                tooltip.textContent = this.getAttribute('data-detail');
                tooltip.style.cssText = `
                    position: absolute;
                    left: 100%;
                    top: 50%;
                    transform: translateY(-50%);
                    margin-left: 20px;
                    background: #1a1a1a;
                    color: #e0e0e0;
                    font-size: 12px;
                    padding: 8px 15px;
                    border-left: 3px solid #8b0000;
                    border-radius: 0 4px 4px 0;
                    white-space: nowrap;
                    z-index: 1000;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.2s ease;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.5);
                    font-family: 'Inter', sans-serif;
                `;
                
                const rect = this.getBoundingClientRect();
                tooltip.style.top = (rect.top + window.scrollY + rect.height / 2) + 'px';
                tooltip.style.left = (rect.right + 10) + 'px';
                
                document.body.appendChild(tooltip);
                
                setTimeout(() => {
                    tooltip.style.opacity = '1';
                }, 10);
                
                this.addEventListener('mouseleave', function onLeave() {
                    tooltip.style.opacity = '0';
                    setTimeout(() => tooltip.remove(), 200);
                    this.removeEventListener('mouseleave', onLeave);
                });
            });
        }
    });
    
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