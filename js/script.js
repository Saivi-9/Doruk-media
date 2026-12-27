// ============================================
// DORUK MEDIA - Main Script
// Works on local file:// and on web servers
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // ---------- Detect if running on file:// protocol ----------
    const isFileProtocol = window.location.protocol === 'file:';

    // ---------- DOM Elements ----------
    const progressBar = document.getElementById('progressBar');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const themeToggle = document.getElementById('themeToggle');
    const langCurrent = document.getElementById('langCurrent');
    const langDropdown = document.getElementById('langDropdown');
    const langSwitcher = document.querySelector('.lang-switcher');
    const backToTop = document.getElementById('backToTop');
    const typewriterEl = document.getElementById('typewriter');
    const canvas = document.getElementById('particleCanvas');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.querySelector('.carousel-dots');
    const faqItems = document.querySelectorAll('.faq-item');
    const serviceCards = document.querySelectorAll('.service-card');
    const modalOverlay = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalClose = document.querySelector('.modal-close');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const reveals = document.querySelectorAll('.reveal');
    const toggleSwitch = document.querySelector('.toggle-switch');

    // ---------- Dark Mode ----------
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', String(currentTheme === 'dark'));
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            themeToggle.setAttribute('aria-pressed', String(nextTheme === 'dark'));
        });
    }

    // ---------- Language Switcher (Dropdown) ----------
    const path = window.location.pathname;
    const currentLang = path.includes('/en/') || path.includes('/en/index.html') ? 'en' :
                        path.includes('/ru/') || path.includes('/ru/index.html') ? 'ru' :
                        path.includes('/ar/') || path.includes('/ar/index.html') ? 'ar' :
                        (document.documentElement.lang || 'tr').toLowerCase();

    const I18N_MESSAGES = {
        tr: {
            serviceDetailNote: 'Detaylı bilgi için iletişime geçin.',
            formValidationError: 'Lütfen gerekli alanları doldurun.',
            newsletterThanks: 'Bültene abone olduğunuz için teşekkürler!',
            slideLabel: 'Yorum',
            prevSlideLabel: 'Önceki yorum',
            nextSlideLabel: 'Sonraki yorum',
            langSwitcherLabel: 'Dil seçimi',
            pricingToggleLabel: 'Yıllık veya aylık fiyatlandırmayı değiştir',
            portfolioEmpty: 'Bu kategoride henüz proje bulunmuyor.',
            scrollProgressLabel: 'Sayfa okuma ilerlemesi',
            testimonialsLabel: 'Müşteri yorumları',
            skipToContent: 'Ana içeriğe geç',
            portfolioFilterLabel: 'Portfolyo kategorileri'
        },
        en: {
            serviceDetailNote: 'Contact us for detailed information.',
            formValidationError: 'Please fill in all required fields.',
            newsletterThanks: 'Thank you for subscribing to our newsletter!',
            slideLabel: 'Testimonial',
            prevSlideLabel: 'Previous testimonial',
            nextSlideLabel: 'Next testimonial',
            langSwitcherLabel: 'Select language',
            pricingToggleLabel: 'Toggle monthly or yearly billing',
            portfolioEmpty: 'No portfolio projects are listed in this category yet.',
            scrollProgressLabel: 'Page scroll progress',
            testimonialsLabel: 'Client testimonials',
            skipToContent: 'Skip to main content',
            portfolioFilterLabel: 'Portfolio categories'
        },
        ru: {
            serviceDetailNote: 'Свяжитесь с нами для получения подробной информации.',
            formValidationError: 'Пожалуйста, заполните обязательные поля.',
            newsletterThanks: 'Спасибо за подписку на нашу рассылку!',
            slideLabel: 'Отзыв',
            prevSlideLabel: 'Предыдущий отзыв',
            nextSlideLabel: 'Следующий отзыв',
            langSwitcherLabel: 'Выбор языка',
            pricingToggleLabel: 'Переключить ежемесячную или годовую оплату',
            portfolioEmpty: 'В этой категории пока нет опубликованных проектов.',
            scrollProgressLabel: 'Прогресс прокрутки страницы',
            testimonialsLabel: 'Отзывы клиентов',
            skipToContent: 'Перейти к основному содержанию',
            portfolioFilterLabel: 'Категории портфолио'
        },
        ar: {
            serviceDetailNote: 'تواصل معنا للحصول على مزيد من التفاصيل.',
            formValidationError: 'يرجى تعبئة الحقول المطلوبة.',
            newsletterThanks: 'شكراً لاشتراكك في نشرتنا البريدية!',
            slideLabel: 'رأي العميل',
            prevSlideLabel: 'الرأي السابق',
            nextSlideLabel: 'الرأي التالي',
            langSwitcherLabel: 'اختيار اللغة',
            pricingToggleLabel: 'التبديل بين الدفع الشهري والسنوي',
            portfolioEmpty: 'لا توجد مشاريع منشورة في هذا التصنيف حالياً.',
            scrollProgressLabel: 'تقدم التمرير في الصفحة',
            testimonialsLabel: 'آراء العملاء',
            skipToContent: 'تخطي إلى المحتوى الرئيسي',
            portfolioFilterLabel: 'تصنيفات الأعمال'
        }
    };
    const localeMessages = I18N_MESSAGES[currentLang] || I18N_MESSAGES.tr;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onActivateKey(el, handler) {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handler(e);
            }
        });
    }

    // ---------- Skip to Main Content Link ----------
    const heroSection = document.getElementById('home');
    if (heroSection && !document.querySelector('.skip-link')) {
        if (!heroSection.hasAttribute('tabindex')) heroSection.setAttribute('tabindex', '-1');
        const skipLink = document.createElement('a');
        skipLink.href = '#home';
        skipLink.className = 'skip-link';
        skipLink.textContent = localeMessages.skipToContent;
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    // ---------- Mobile Menu ----------
    if (hamburger && nav) {
        if (nav.id) hamburger.setAttribute('aria-controls', nav.id);
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(hamburger.classList.contains('active')));
        });
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                nav.classList.remove('active');
            }
        });
    }
    const navLinks = Array.from(document.querySelectorAll('.nav-list a'));
    function setActiveNavLink(activeHash) {
        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === activeHash;
            link.classList.toggle('active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) setActiveNavLink(href);
            if (hamburger) {
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
            if (nav) nav.classList.remove('active');
        });
    });
    const navSections = navLinks
        .map(link => link.getAttribute('href'))
        .filter(href => href && href.startsWith('#') && href.length > 1)
        .map(href => document.querySelector(href))
        .filter(Boolean);
    if (navSections.length > 0 && 'IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            const visible = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (visible && visible.target.id) {
                setActiveNavLink(`#${visible.target.id}`);
            }
        }, { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] });
        navSections.forEach(section => navObserver.observe(section));
    }

    // ---------- Scroll Progress ----------
    if (progressBar) {
        progressBar.setAttribute('role', 'progressbar');
        progressBar.setAttribute('aria-label', localeMessages.scrollProgressLabel);
        progressBar.setAttribute('aria-valuemin', '0');
        progressBar.setAttribute('aria-valuemax', '100');
        progressBar.setAttribute('aria-valuenow', '0');
    }
    if (backToTop) {
        const initiallyVisible = window.pageYOffset > 500;
        backToTop.setAttribute('aria-hidden', String(!initiallyVisible));
        backToTop.tabIndex = initiallyVisible ? 0 : -1;
    }
    let scrollTicking = false;
    function updateScrollUI() {
        scrollTicking = false;
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        if (progressBar) {
            progressBar.style.width = progress + '%';
            progressBar.setAttribute('aria-valuenow', String(Math.round(progress)));
        }
        if (backToTop) {
            const shouldShow = scrollTop > 500;
            backToTop.classList.toggle('show', shouldShow);
            backToTop.setAttribute('aria-hidden', String(!shouldShow));
            backToTop.tabIndex = shouldShow ? 0 : -1;
        }
    }
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });

    // ---------- Keyboard Escape Accessibility ----------
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (langSwitcher && langSwitcher.classList.contains('active')) {
                const focusInLang = langDropdown && langDropdown.contains(document.activeElement);
                langSwitcher.classList.remove('active');
                if (langCurrent) {
                    langCurrent.setAttribute('aria-expanded', 'false');
                    if (focusInLang) langCurrent.focus();
                }
            }
            if (hamburger && hamburger.classList.contains('active')) {
                const focusInNav = nav && nav.contains(document.activeElement);
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                if (nav) nav.classList.remove('active');
                if (focusInNav) hamburger.focus();
            }
            if (modalOverlay && modalOverlay.classList.contains('active')) {
                closeServiceModal();
            }
        }
    });

    if (langCurrent && langSwitcher && langDropdown) {
        langCurrent.setAttribute('role', 'button');
        langCurrent.setAttribute('tabindex', '0');
        langCurrent.setAttribute('aria-haspopup', 'listbox');
        langCurrent.setAttribute('aria-expanded', 'false');
        langCurrent.setAttribute('aria-label', localeMessages.langSwitcherLabel);
        langDropdown.setAttribute('role', 'listbox');

        const langOptions = Array.from(langDropdown.querySelectorAll('li'));

        function focusLangOption(index) {
            if (langOptions.length === 0) return;
            const bounded = (index + langOptions.length) % langOptions.length;
            langOptions[bounded].focus();
        }

        function toggleLangMenu(e) {
            e.stopPropagation();
            const isOpen = langSwitcher.classList.toggle('active');
            langCurrent.setAttribute('aria-expanded', String(isOpen));
        }

        langCurrent.addEventListener('click', toggleLangMenu);
        onActivateKey(langCurrent, toggleLangMenu);
        langCurrent.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!langSwitcher.classList.contains('active')) {
                    langSwitcher.classList.add('active');
                    langCurrent.setAttribute('aria-expanded', 'true');
                }
                const currentIdx = langOptions.findIndex(li => li.dataset.lang === currentLang);
                const startIdx = currentIdx >= 0 ? currentIdx : 0;
                focusLangOption(e.key === 'ArrowDown' ? startIdx : langOptions.length - 1);
            }
        });

        document.addEventListener('click', () => {
            langSwitcher.classList.remove('active');
            langCurrent.setAttribute('aria-expanded', 'false');
        });
        document.addEventListener('focusin', (e) => {
            if (langSwitcher.classList.contains('active') && !langSwitcher.contains(e.target)) {
                langSwitcher.classList.remove('active');
                langCurrent.setAttribute('aria-expanded', 'false');
            }
        });

        // Build correct path for language folders
        function getLanguagePath(lang) {
            if (isFileProtocol) {
                return '../' + lang + '/index.html';
            } else {
                return '/' + lang + '/';
            }
        }

        langOptions.forEach((li, idx) => {
            const isCurrentLang = li.dataset.lang === currentLang;
            li.setAttribute('role', 'option');
            li.setAttribute('tabindex', '0');
            li.setAttribute('aria-selected', String(isCurrentLang));

            function navigateToLang() {
                const lang = li.dataset.lang;
                if (lang) {
                    window.location.href = getLanguagePath(lang);
                }
            }

            li.addEventListener('click', navigateToLang);
            onActivateKey(li, navigateToLang);
            li.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    focusLangOption(idx + 1);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    focusLangOption(idx - 1);
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    focusLangOption(0);
                } else if (e.key === 'End') {
                    e.preventDefault();
                    focusLangOption(langOptions.length - 1);
                }
            });
        });

        const activeLi = langDropdown.querySelector(`li[data-lang="${currentLang}"]`);
        const langNameEl = document.getElementById('langName');
        if (activeLi && langNameEl) {
            activeLi.classList.add('active');
            langNameEl.textContent = activeLi.textContent.trim().split(' ')[1] || activeLi.textContent.trim();
        }
    }

    // ---------- Typewriter Animation ----------
    const wordsTr = ['Sosyal Medya Ajansı', 'Sosyal Medya Yönetimi', 'Sosyal Medya Reklamı'];
    const htmlLang = document.documentElement.lang;
    let words;
    if (htmlLang === 'tr') words = wordsTr;
    else if (htmlLang === 'en') words = ['Social Media Agency', 'Social Media Management', 'Social Media Advertising'];
    else if (htmlLang === 'ru') words = ['Агентство соцмедиа', 'Управление соцмедиа', 'Реклама в соцмедиа'];
    else if (htmlLang === 'ar') words = ['وكالة تواصل اجتماعي', 'إدارة التواصل الاجتماعي', 'إعلانات التواصل الاجتماعي'];
    else words = wordsTr;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typewriterTimerId = null;
    function scheduleType(delay) {
        typewriterTimerId = setTimeout(type, delay);
    }
    function type() {
        typewriterTimerId = null;
        if (document.hidden) return;
        const current = words[wordIndex];
        if (isDeleting) charIndex--;
        else charIndex++;
        typewriterEl.textContent = current.substring(0, charIndex);
        if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            scheduleType(1500);
            return;
        }
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
        const speed = isDeleting ? 60 : 120;
        scheduleType(speed);
    }
    if (typewriterEl) {
        if (prefersReducedMotion) {
            typewriterEl.textContent = words[0];
        } else {
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && typewriterTimerId === null) {
                    scheduleType(120);
                }
            });
            type();
        }
    }

    // ---------- Particle Canvas ----------
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        function resize() {
            width = window.innerWidth;
            height = canvas.parentElement.offsetHeight;
            canvas.width = width;
            canvas.height = height;
        }
        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.4 + 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(245,158,11,${this.opacity})`;
                ctx.fill();
            }
        }
        let lastParticleWidth = 0;
        let lastParticleHeight = 0;
        function initParticles() {
            resize();
            lastParticleWidth = width;
            lastParticleHeight = height;
            particles = [];
            const count = Math.min(60, Math.floor(width / 20));
            for (let i = 0; i < count; i++) particles.push(new Particle());
        }
        let particleRafId = null;
        function animateParticles() {
            if (document.hidden) {
                particleRafId = null;
                return;
            }
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => { p.update(); p.draw(); });
            particleRafId = requestAnimationFrame(animateParticles);
        }
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && particleRafId === null) {
                animateParticles();
            }
        });
        let resizeDebounceId = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeDebounceId);
            resizeDebounceId = setTimeout(() => {
                const nextWidth = window.innerWidth;
                const nextHeight = canvas.parentElement.offsetHeight;
                if (nextWidth !== lastParticleWidth || Math.abs(nextHeight - lastParticleHeight) > 40) {
                    initParticles();
                }
            }, 150);
        });
        initParticles();
        animateParticles();
    }

    // ---------- Scroll Reveal + Counter ----------
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const counters = entry.target.querySelectorAll('.stat-number[data-count]');
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count, 10);
                    if (Number.isNaN(target)) return;
                    if (prefersReducedMotion) {
                        counter.textContent = String(target);
                        return;
                    }
                    let count = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) { count = target; clearInterval(timer); }
                        counter.textContent = Math.floor(count);
                    }, 30);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    reveals.forEach(el => observer.observe(el));

    // ---------- Pricing Toggle ----------
    if (toggleSwitch) {
        toggleSwitch.setAttribute('role', 'switch');
        toggleSwitch.setAttribute('tabindex', '0');
        toggleSwitch.setAttribute('aria-checked', 'false');
        toggleSwitch.setAttribute('aria-label', localeMessages.pricingToggleLabel);

        function togglePricing() {
            toggleSwitch.classList.toggle('yearly');
            const isYearly = toggleSwitch.classList.contains('yearly');
            toggleSwitch.setAttribute('aria-checked', String(isYearly));
            document.querySelectorAll('.price.monthly').forEach(el => el.style.display = isYearly ? 'none' : 'inline');
            document.querySelectorAll('.price.yearly').forEach(el => el.style.display = isYearly ? 'inline' : 'none');
        }

        toggleSwitch.addEventListener('click', togglePricing);
        onActivateKey(toggleSwitch, togglePricing);
        // Initialize monthly view
        document.querySelectorAll('.price.yearly').forEach(el => el.style.display = 'none');
    }

    // ---------- Portfolio Filter ----------
    const portfolioGrid = document.querySelector('.portfolio-grid');
    let portfolioEmptyNotice = null;
    if (portfolioGrid) {
        portfolioEmptyNotice = document.createElement('p');
        portfolioEmptyNotice.className = 'portfolio-empty';
        portfolioEmptyNotice.setAttribute('role', 'status');
        portfolioEmptyNotice.textContent = localeMessages.portfolioEmpty;
        portfolioEmptyNotice.style.display = 'none';
        portfolioGrid.appendChild(portfolioEmptyNotice);
    }

    const filterList = Array.from(filterBtns);
    const filterGroup = filterList[0]?.parentElement;
    if (filterGroup) {
        filterGroup.setAttribute('role', 'group');
        filterGroup.setAttribute('aria-label', localeMessages.portfolioFilterLabel);
    }

    filterBtns.forEach(btn => {
        if (!btn.getAttribute('type')) btn.setAttribute('type', 'button');
        btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            const filter = btn.dataset.filter;
            let visibleCount = 0;
            portfolioItems.forEach(item => {
                const isVisible = filter === 'all' || item.dataset.category === filter;
                item.style.display = isVisible ? 'block' : 'none';
                if (isVisible) visibleCount++;
            });
            if (portfolioEmptyNotice) {
                portfolioEmptyNotice.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
        btn.addEventListener('keydown', (e) => {
            const idx = filterList.indexOf(btn);
            if (idx === -1 || filterList.length === 0) return;
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                filterList[(idx + 1) % filterList.length].focus();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                filterList[(idx - 1 + filterList.length) % filterList.length].focus();
            } else if (e.key === 'Home') {
                e.preventDefault();
                filterList[0].focus();
            } else if (e.key === 'End') {
                e.preventDefault();
                filterList[filterList.length - 1].focus();
            }
        });
    });

    // ---------- Testimonials Carousel ----------
    if (carouselTrack && carouselTrack.children.length > 0 && dotsContainer && prevBtn && nextBtn) {
        const cards = carouselTrack.children;
        const isRtl = document.documentElement.dir === 'rtl';
        let currentIndex = 0;
        let dots = [];
        function updateCarousel() {
            const offset = isRtl ? currentIndex * 100 : -(currentIndex * 100);
            carouselTrack.style.transform = `translateX(${offset}%)`;
            Array.from(cards).forEach((card, i) => {
                card.setAttribute('role', 'group');
                card.setAttribute('aria-roledescription', 'slide');
                card.setAttribute('aria-label', `${localeMessages.slideLabel} ${i + 1} / ${cards.length}`);
                card.setAttribute('aria-hidden', String(i !== currentIndex));
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
                dot.setAttribute('aria-pressed', String(i === currentIndex));
            });
        }
        function createDots() {
            dotsContainer.innerHTML = '';
            dots = [];
            for (let i = 0; i < cards.length; i++) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.classList.add('dot-indicator');
                dot.setAttribute('aria-label', `${localeMessages.slideLabel} ${i + 1}`);
                dot.setAttribute('aria-pressed', String(i === 0));
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                });
                dotsContainer.appendChild(dot);
                dots.push(dot);
            }
            dots[0].classList.add('active');
        }
        createDots();
        updateCarousel();
        if (!prevBtn.getAttribute('aria-label')) prevBtn.setAttribute('aria-label', localeMessages.prevSlideLabel);
        if (!nextBtn.getAttribute('aria-label')) nextBtn.setAttribute('aria-label', localeMessages.nextSlideLabel);
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            updateCarousel();
        });
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % cards.length;
            updateCarousel();
        });
        let carouselPaused = false;
        const carouselRoot = carouselTrack.parentElement;
        if (carouselRoot) {
            carouselRoot.setAttribute('role', 'region');
            carouselRoot.setAttribute('aria-roledescription', 'carousel');
            carouselRoot.setAttribute('aria-label', localeMessages.testimonialsLabel);
            if (!carouselRoot.hasAttribute('tabindex')) carouselRoot.setAttribute('tabindex', '0');
            carouselTrack.setAttribute('aria-live', 'polite');
            carouselRoot.addEventListener('mouseenter', () => { carouselPaused = true; });
            carouselRoot.addEventListener('mouseleave', () => { carouselPaused = false; });
            carouselRoot.addEventListener('focusin', () => { carouselPaused = true; });
            carouselRoot.addEventListener('focusout', (e) => {
                if (!carouselRoot.contains(e.relatedTarget)) {
                    carouselPaused = false;
                }
            });
            carouselRoot.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
                    updateCarousel();
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    currentIndex = (currentIndex + 1) % cards.length;
                    updateCarousel();
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    currentIndex = 0;
                    updateCarousel();
                } else if (e.key === 'End') {
                    e.preventDefault();
                    currentIndex = cards.length - 1;
                    updateCarousel();
                } else if (e.key === ' ') {
                    e.preventDefault();
                    carouselPaused = !carouselPaused;
                    carouselRoot.setAttribute('data-paused', String(carouselPaused));
                }
            });
        }
        if (!prefersReducedMotion) {
            setInterval(() => {
                if (carouselPaused || document.hidden) return;
                currentIndex = (currentIndex + 1) % cards.length;
                updateCarousel();
            }, 5000);
        }
    }

    // ---------- FAQ Accordion ----------
    const faqQuestions = Array.from(faqItems)
        .map(item => item.querySelector('.faq-question'))
        .filter(Boolean);
    faqItems.forEach((item, idx) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!question) return;
        if (!question.id) question.id = `faq-question-${idx + 1}`;
        question.setAttribute('role', 'button');
        question.setAttribute('tabindex', '0');
        question.setAttribute('aria-expanded', String(item.classList.contains('active')));
        if (answer) {
            if (!answer.id) answer.id = `faq-answer-${idx + 1}`;
            answer.setAttribute('role', 'region');
            answer.setAttribute('aria-labelledby', question.id);
            question.setAttribute('aria-controls', answer.id);
        }

        function toggleFaqItem() {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => {
                i.classList.remove('active');
                const qBtn = i.querySelector('.faq-question');
                if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        }

        question.addEventListener('click', toggleFaqItem);
        onActivateKey(question, toggleFaqItem);
        question.addEventListener('keydown', (e) => {
            const currentPos = faqQuestions.indexOf(question);
            if (currentPos === -1 || faqQuestions.length === 0) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                faqQuestions[(currentPos + 1) % faqQuestions.length].focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                faqQuestions[(currentPos - 1 + faqQuestions.length) % faqQuestions.length].focus();
            } else if (e.key === 'Home') {
                e.preventDefault();
                faqQuestions[0].focus();
            } else if (e.key === 'End') {
                e.preventDefault();
                faqQuestions[faqQuestions.length - 1].focus();
            }
        });
    });

    // ---------- Service Modal ----------
    let lastFocusedBeforeModal = null;
    let previousBodyOverflow = '';
    if (modalOverlay) {
        modalOverlay.setAttribute('role', 'dialog');
        modalOverlay.setAttribute('aria-modal', 'true');
        modalOverlay.setAttribute('aria-hidden', 'true');
        if (modalTitle) modalOverlay.setAttribute('aria-labelledby', 'modalTitle');
        if (modalDescription) modalOverlay.setAttribute('aria-describedby', 'modalDescription');
    }
    function openServiceModal(card) {
        if (!modalOverlay || !modalTitle || !modalDescription) return;
        lastFocusedBeforeModal = document.activeElement;
        previousBodyOverflow = document.body.style.overflow;
        const title = card.querySelector('h3')?.textContent || '';
        const description = card.querySelector('p')?.textContent || '';
        modalTitle.textContent = title;
        modalDescription.textContent = `${description} ${localeMessages.serviceDetailNote}`;
        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
    }
    function closeServiceModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = previousBodyOverflow;
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    }
    serviceCards.forEach(card => {
        if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('click', () => openServiceModal(card));
        onActivateKey(card, () => openServiceModal(card));
    });
    if (modalClose && modalOverlay) {
        modalClose.addEventListener('click', closeServiceModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeServiceModal();
            }
        });
        modalOverlay.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab' || !modalOverlay.classList.contains('active')) return;
            const focusables = Array.from(
                modalOverlay.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
            ).filter(el => el.offsetParent !== null);
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    // ---------- Form Validation ----------
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactSuccessEl = document.getElementById('formSuccess');
    if (contactSuccessEl) {
        contactSuccessEl.setAttribute('role', 'status');
        contactSuccessEl.setAttribute('aria-live', 'polite');
    }
    function setFormFeedback(el, message, isError) {
        if (!el) return;
        el.textContent = message;
        el.classList.toggle('is-error', isError);
        el.classList.toggle('is-success', !isError);
        el.setAttribute('role', isError ? 'alert' : 'status');
        el.style.display = message ? 'block' : 'none';
    }
    if (contactForm) {
        contactForm.setAttribute('novalidate', '');
        const contactErrorEl = document.createElement('p');
        contactErrorEl.id = 'formError';
        contactErrorEl.className = 'form-feedback';
        contactErrorEl.setAttribute('aria-live', 'polite');
        if (contactSuccessEl && contactSuccessEl.parentNode === contactForm) {
            contactForm.insertBefore(contactErrorEl, contactSuccessEl);
        } else {
            contactForm.appendChild(contactErrorEl);
        }

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        [nameInput, emailInput].forEach(input => {
            if (!input) return;
            input.addEventListener('input', () => {
                input.removeAttribute('aria-invalid');
                setFormFeedback(contactErrorEl, '', false);
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = nameInput?.value.trim() || '';
            const email = emailInput?.value.trim() || '';
            const isNameValid = name.length > 0;
            const isEmailValid = EMAIL_PATTERN.test(email);
            if (nameInput) nameInput.setAttribute('aria-invalid', String(!isNameValid));
            if (emailInput) emailInput.setAttribute('aria-invalid', String(!isEmailValid));
            if (isNameValid && isEmailValid) {
                setFormFeedback(contactErrorEl, '', false);
                if (contactSuccessEl) contactSuccessEl.style.display = 'block';
                contactForm.reset();
                if (nameInput) nameInput.removeAttribute('aria-invalid');
                if (emailInput) emailInput.removeAttribute('aria-invalid');
                setTimeout(() => {
                    if (contactSuccessEl) contactSuccessEl.style.display = 'none';
                }, 4000);
            } else {
                if (contactSuccessEl) contactSuccessEl.style.display = 'none';
                setFormFeedback(contactErrorEl, localeMessages.formValidationError, true);
                const firstInvalid = !isNameValid ? nameInput : emailInput;
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }
    if (newsletterForm) {
        newsletterForm.setAttribute('novalidate', '');
        const newsletterFeedbackEl = document.createElement('p');
        newsletterFeedbackEl.className = 'form-feedback newsletter-feedback';
        newsletterFeedbackEl.setAttribute('aria-live', 'polite');
        newsletterForm.insertAdjacentElement('afterend', newsletterFeedbackEl);

        const newsletterEmailInput = newsletterForm.querySelector('input[type="email"]');
        if (newsletterEmailInput) {
            newsletterEmailInput.addEventListener('input', () => {
                newsletterEmailInput.removeAttribute('aria-invalid');
                setFormFeedback(newsletterFeedbackEl, '', false);
            });
        }

        let newsletterTimerId = null;
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearTimeout(newsletterTimerId);
            const email = newsletterEmailInput?.value.trim() || '';
            const isEmailValid = EMAIL_PATTERN.test(email);
            if (newsletterEmailInput) newsletterEmailInput.setAttribute('aria-invalid', String(!isEmailValid));
            if (isEmailValid) {
                setFormFeedback(newsletterFeedbackEl, localeMessages.newsletterThanks, false);
                newsletterForm.reset();
                if (newsletterEmailInput) newsletterEmailInput.removeAttribute('aria-invalid');
                newsletterTimerId = setTimeout(() => {
                    setFormFeedback(newsletterFeedbackEl, '', false);
                }, 4000);
            } else {
                setFormFeedback(newsletterFeedbackEl, localeMessages.formValidationError, true);
                if (newsletterEmailInput) newsletterEmailInput.focus();
            }
        });
    }

    // ---------- Back to Top ----------
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: scrollBehavior });
        });
    }

    // ---------- Smooth Scroll ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: scrollBehavior });
            }
        });
    });
});