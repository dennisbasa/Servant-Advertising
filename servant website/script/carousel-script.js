/**
 * Lightbox Manager Class
 */
class Lightbox {
  constructor() {
    this.el = document.getElementById('lightbox');
    if (!this.el) return;

    this.imgEl = document.getElementById('lightbox-img');
    this.closeBtn = document.querySelector('.lightbox-close');
    this.prevBtn = document.querySelector('.lightbox-prev');
    this.nextBtn = document.querySelector('.lightbox-next');
    
    this.images = [];
    this.currentIndex = 0;
    this.touchStartX = 0;

    this.initEvents();
  }

  initEvents() {
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.changeImage(-1));
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.changeImage(1));
    if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
    
    this.el.addEventListener('click', (e) => {
      if (e.target === this.el) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'ArrowLeft') this.changeImage(-1);
      if (e.key === 'ArrowRight') this.changeImage(1);
      if (e.key === 'Escape') this.close();
    });

    this.el.addEventListener('touchstart', e => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.el.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchEndX - this.touchStartX;
      
      if (swipeDistance < -40) this.changeImage(1);
      else if (swipeDistance > 40) this.changeImage(-1);
    }, { passive: true });
  }

  get isOpen() {
    return this.el.classList.contains('show');
  }

  open(images, startIndex, targetImgSrc) {
    this.images = images;
    this.currentIndex = startIndex;

    this.imgEl.style.transition = 'none';
    this.imgEl.style.transform = 'scale(1) translateX(0)';
    this.imgEl.style.opacity = '1';
    this.imgEl.src = targetImgSrc;
    
    this.el.classList.add('show');
  }

  close() {
    this.el.classList.remove('show');
  }

  changeImage(direction) {
    if (!this.images.length || !this.imgEl) return;

    let nextIndex = this.currentIndex + direction;
    if (nextIndex < 0) nextIndex = this.images.length - 1;
    else if (nextIndex >= this.images.length) nextIndex = 0;

    this.imgEl.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
    this.imgEl.style.opacity = '0';
    this.imgEl.style.transform = `scale(0.95) translateX(${direction * -30}px)`;

    setTimeout(() => {
      this.currentIndex = nextIndex;
      this.imgEl.src = this.images[this.currentIndex].src;
      
      this.imgEl.style.transition = 'none';
      this.imgEl.style.transform = `scale(0.95) translateX(${direction * 30}px)`;
      this.imgEl.offsetHeight; 

      this.imgEl.style.transition = 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease';
      this.imgEl.style.opacity = '1';
      this.imgEl.style.transform = 'scale(1) translateX(0)';
    }, 200);
  }
}

/**
 * Carousel Manager Class (Pure Percentage Flex Variant)
 */
class Carousel {
  constructor(carouselElement, lightboxInstance) {
    this.carousel = carouselElement;
    this.lightbox = lightboxInstance;
    
    this.track = this.carousel.querySelector('.carousel-track');
    this.container = this.carousel.querySelector('.carousel-track-container');
    this.slides = Array.from(this.track.children);
    this.nextBtn = this.carousel.querySelector('[data-carousel-btn-right]');
    this.prevBtn = this.carousel.querySelector('[data-carousel-btn-left]');
    
    this.dotsNav = this.carousel.querySelector('[data-carousel-nav]');
    this.dots = this.dotsNav ? Array.from(this.dotsNav.children) : [];
    
    this.touchStartX = 0;

    this.init();
  }

  init() {
    if (!this.slides.length) return;
    
    // Check initial state alignment for navigation visibility defaults
    const currentSlide = this.track.querySelector('.current-slide') || this.slides[0];
    const initialIndex = this.slides.indexOf(currentSlide);
    this.toggleArrows(initialIndex);
    
    this.initEvents();
  }

  moveToSlide(targetSlide) {
    const currentSlide = this.track.querySelector('.current-slide') || this.slides[0];
    const targetIndex = this.slides.indexOf(targetSlide);
    
    // Shift track container using pure CSS layout percentages
    this.track.style.transform = `translateX(-${targetIndex * 100}%)`;
    
    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');

    this.updateDots(targetIndex);
    this.toggleArrows(targetIndex);
  }

  updateDots(targetIndex) {
    if (!this.dots.length) return;
    const currentDot = this.dots.find(dot => dot.classList.contains('current-slide'));
    const targetDot = this.dots[targetIndex];
    
    if (currentDot && targetDot) {
      currentDot.classList.remove('current-slide');
      targetDot.classList.add('current-slide');
    }
  }

  toggleArrows(targetIndex) {
    if (this.prevBtn) this.prevBtn.classList.toggle('is-hidden', targetIndex === 0);
    if (this.nextBtn) this.nextBtn.classList.toggle('is-hidden', targetIndex === this.slides.length - 1);
  }

  initEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        const currentSlide = this.track.querySelector('.current-slide') || this.slides[0];
        if (currentSlide.previousElementSibling) this.moveToSlide(currentSlide.previousElementSibling);
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        const currentSlide = this.track.querySelector('.current-slide') || this.slides[0];
        if (currentSlide.nextElementSibling) this.moveToSlide(currentSlide.nextElementSibling);
      });
    }

    if (this.dotsNav) {
      this.dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;
        const targetIndex = this.dots.indexOf(targetDot);
        if (this.slides[targetIndex]) this.moveToSlide(this.slides[targetIndex]);
      });
    }

    if (this.lightbox) {
      this.track.addEventListener('click', e => {
        if (e.target.tagName === 'IMG') {
          const activeImages = Array.from(this.track.querySelectorAll('img'));
          const targetIndex = activeImages.indexOf(e.target);
          this.lightbox.open(activeImages, targetIndex, e.target.src);
        }
      });
    }

    if (this.container) {
      this.container.addEventListener('touchstart', e => {
        this.touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      this.container.addEventListener('touchend', e => {
        const swipeDistance = e.changedTouches[0].screenX - this.touchStartX;
        if (swipeDistance < -50 && this.nextBtn && !this.nextBtn.classList.contains('is-hidden')) {
          this.nextBtn.click();
        } else if (swipeDistance > 50 && this.prevBtn && !this.prevBtn.classList.contains('is-hidden')) {
          this.prevBtn.click();
        }
      }, { passive: true });
    }
  }
}

/**
 * Global Initializer
 */
document.addEventListener('DOMContentLoaded', () => {
  const globalLightbox = new Lightbox();
  const carouselElements = document.querySelectorAll('[data-carousel]');
  Array.from(carouselElements).map(el => new Carousel(el, globalLightbox));
});