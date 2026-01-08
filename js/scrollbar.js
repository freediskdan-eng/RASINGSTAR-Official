document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    let isScrolling;

    window.addEventListener('scroll', () => {
        // Добавляем класс, когда страница скроллится
        document.body.classList.add('is-scrolling');

        // Очищаем таймер
        window.clearTimeout(isScrolling);

        // Убираем класс через 500мс после остановки
        isScrolling = setTimeout(() => {
            document.body.classList.remove('is-scrolling');
        }, 500);
    }, false);
});