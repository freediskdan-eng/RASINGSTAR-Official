const slides = [
    { sub: "RASINGSTAR Ecosystem", title: "Официальный сайт<br> разящей звезды", cta: "Ознакомиться", link: "#shop" },
    { sub: "Community Update", title: "Проект <br> Личный Бюджет", cta: "Открыть сервис", link: "#products" },
    { sub: "Creative Mode", title: "Товары<br> Для твоего <br>устройства", cta: "Приобрести", link: "#shop" },
    { sub: "Digital Security", title: "Услуги фотографии <br> НОВОГО ПОКОЛЕНИЯ", cta: "Узнать больше", link: "#photo" },
    { sub: "Global Events", title: "СТАНЬ ЧАСТЬЮ <br> НАШЕЙ СЕМЬИ", cta: "Узнать", link: "#family" },
    { sub: "Career Growth", title: "СТАНЬ ЧАСТЬЮ <br> НАШЕЙ КОМАНДЫ", cta: "Смотреть вакансии", link: "#join-us" },
    { sub: "Premium Support", title: "МЫ ВСЕГДА <br> НА СВЯЗИ 24/7", cta: "Получить помощь", link: "#chat-faq" }
];

let currentIndex = 0;
const slideTime = 5000;
let slideInterval = null;
let isTransitioning = false;

function updateSlide(index, isFirstRun = false) {
    if (isTransitioning) return;
    isTransitioning = true;

    const contentBlock = document.getElementById('slider-content');
    const dots = document.querySelectorAll('.dot-progress');
    const ctaBtn = document.getElementById('slide-cta');

    // Сбрасываем все индикаторы
    dots.forEach(dot => {
        dot.style.transition = 'none';
        dot.style.width = '0%';
    });

    const changeContent = () => {
        const slide = slides[index];
        document.getElementById('slide-sub').innerText = slide.sub;
        document.getElementById('slide-title').innerHTML = slide.title;
        
        // Обновляем текст и ссылку кнопки
        ctaBtn.innerText = slide.cta;
        ctaBtn.onclick = () => {
            window.location.href = slide.link; // Переход по ссылке
        };

        contentBlock.classList.remove('fade-out');
        contentBlock.classList.add('fade-in');

        setTimeout(() => {
            dots[index].style.transition = `width ${slideTime}ms linear`;
            dots[index].style.width = '100%';
            isTransitioning = false;
        }, 50);
    };

    if (isFirstRun) {
        changeContent();
    } else {
        contentBlock.classList.remove('fade-in');
        contentBlock.classList.add('fade-out');
        setTimeout(changeContent, 600);
    }
}

// Функция для клика по точкам
function setupPagination() {
    const dotWrappers = document.querySelectorAll('.dot-wrapper');
    dotWrappers.forEach((wrapper, index) => {
        wrapper.style.cursor = 'pointer'; // Делаем курсор рукой
        wrapper.onclick = () => {
            if (currentIndex !== index && !isTransitioning) {
                currentIndex = index;
                startSlider(); // Перезапускаем слайдер с выбранного индекса
            }
        };
    });
}

function startSlider() {
    if (slideInterval) clearInterval(slideInterval);
    updateSlide(currentIndex, true); // Принудительно обновляем сразу
    
    slideInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlide(currentIndex);
    }, slideTime + 800);
}

// Запуск
setupPagination();
startSlider();