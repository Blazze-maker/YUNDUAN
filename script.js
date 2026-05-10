document.addEventListener('DOMContentLoaded', function() {
    const langBtn = document.getElementById('langSwitch');
    let currentLang = 'zh';
    
    if (langBtn) {
        langBtn.addEventListener('click', function() {
            currentLang = currentLang === 'zh' ? 'en' : 'zh';
            document.body.classList.toggle('english');
            langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
            localStorage.setItem('preferredLang', currentLang);
        });
    }
    
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang === 'en') {
        document.body.classList.add('english');
        if (langBtn) langBtn.textContent = '中文';
        currentLang = 'en';
    }
    
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });
    
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => observer.observe(el));
    
    const modeTabs = document.querySelectorAll('.mode-tab');
    const modeContents = document.querySelectorAll('.mode-content');
    modeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const mode = this.dataset.mode;
            modeTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            modeContents.forEach(c => c.classList.remove('active'));
            document.getElementById(mode + '-mode').classList.add('active');
        });
    });
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                const lightbox = document.createElement('div');
                lightbox.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:pointer;padding:20px;';
                const lightboxImg = document.createElement('img');
                lightboxImg.src = img.src;
                lightboxImg.style.cssText = 'max-width:90%;max-height:90%;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,0.5);';
                lightbox.appendChild(lightboxImg);
                document.body.appendChild(lightbox);
                lightbox.addEventListener('click', function() { this.remove(); });
            }
        });
    });
    
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        setInterval(() => {
            statusDot.style.background = statusDot.style.background === 'rgb(244, 67, 54)' ? '#4CAF50' : '#f44336';
            setTimeout(() => { statusDot.style.background = '#4CAF50'; }, 500);
        }, 3000);
    }
});