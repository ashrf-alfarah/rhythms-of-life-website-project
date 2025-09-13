// شريط تمرير للصور مخصص
class ImageSlider {
    constructor(container) {
        this.container = container;
        this.slides = container.querySelectorAll('.slide');
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        
        this.init();
    }
    
    init() {
        this.createNavigation();
        this.showSlide(0);
        this.autoPlay();
    }
    
    createNavigation() {
        // إنشاء أزرار التنقل
        const navContainer = document.createElement('div');
        navContainer.className = 'slider-nav';
        
        const prevBtn = document.createElement('button');
        prevBtn.innerHTML = '&#8249;';
        prevBtn.className = 'nav-btn prev-btn';
        prevBtn.addEventListener('click', () => this.prevSlide());
        
        const nextBtn = document.createElement('button');
        nextBtn.innerHTML = '&#8250;';
        nextBtn.className = 'nav-btn next-btn';
        nextBtn.addEventListener('click', () => this.nextSlide());
        
        navContainer.appendChild(prevBtn);
        navContainer.appendChild(nextBtn);
        this.container.appendChild(navContainer);
        
        // إنشاء نقاط التنقل
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';
        
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('span');
            dot.className = 'dot';
            dot.addEventListener('click', () => this.showSlide(i));
            dotsContainer.appendChild(dot);
        }
        
        this.container.appendChild(dotsContainer);
        this.dots = dotsContainer.querySelectorAll('.dot');
    }
    
    showSlide(index) {
        this.slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
        });
        
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(next);
    }
    
    prevSlide() {
        const prev = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(prev);
    }
    
    autoPlay() {
        setInterval(() => {
            this.nextSlide();
        }, 5000); // تغيير الشريحة كل 5 ثوانٍ
    }
}

// تهيئة شريط التمرير عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.querySelector('.image-slider');
    if (sliderContainer) {
        new ImageSlider(sliderContainer);
    }
});

