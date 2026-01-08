document.addEventListener('DOMContentLoaded', () => {
    // 1. Инициализация (Слайдер и Кнопка связи)
    if (typeof startSlider === 'function') startSlider();
    if (typeof initFAB === 'function') initFAB();

    // 2. Логика Бургера и Мобильного меню
    const burgerToggle = document.getElementById('burgerToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const body = document.body;

    if (burgerToggle && mobileMenu) {
        burgerToggle.addEventListener('click', () => {
            burgerToggle.classList.toggle('open');
            mobileMenu.classList.toggle('active');
            body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerToggle.classList.remove('open');
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
            });
        });
    }

    // 3. Пагинация слайдера
    const dots = document.querySelectorAll('.dot-wrapper');
    dots.forEach((dot, i) => {
        dot.onclick = () => {
            if (typeof currentIndex !== 'undefined' && typeof isTransitioning !== 'undefined') {
                if (currentIndex === i || isTransitioning) return;
                currentIndex = i;
                if (typeof startSlider === 'function') startSlider();
            }
        };
    });

    // 4. Прокрутка Хедера
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // 5. Логика галереи
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.modal-close');
    const prevBtn = document.querySelector('.modal-prev');
    const nextBtn = document.querySelector('.modal-next');

    const galleryItems = Array.from(document.querySelectorAll('.gallery-portrait, .grid-item'));
    let currentGalleryIndex = 0;

    if (modal && modalImg) {
        const updateModalImage = (index) => {
            currentGalleryIndex = index;
            const item = galleryItems[index];
            let imageUrl = '';

            modalImg.classList.remove('visible');

            setTimeout(() => {
                if (item.classList.contains('gallery-portrait')) {
                    imageUrl = item.querySelector('img').src;
                } else {
                    const bg = item.style.backgroundImage;
                    imageUrl = bg.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
                }

                modalImg.src = imageUrl;
                modalImg.onload = () => modalImg.classList.add('visible');
                if (modalImg.complete) modalImg.classList.add('visible');
            }, 250);
        };

        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                modal.classList.add('active');
                body.style.overflow = 'hidden';
                updateModalImage(index);
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            modalImg.classList.remove('visible');
            body.style.overflow = '';
        };

        if (closeBtn) closeBtn.onclick = closeModal;
        if (nextBtn) {
            nextBtn.onclick = (e) => {
                e.stopPropagation();
                currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
                updateModalImage(currentGalleryIndex);
            };
        }
        if (prevBtn) {
            prevBtn.onclick = (e) => {
                e.stopPropagation();
                currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
                updateModalImage(currentGalleryIndex);
            };
        }
        modal.onclick = (e) => { if (e.target === modal) closeModal(); };
        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('active')) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
            if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
        });
    }
});