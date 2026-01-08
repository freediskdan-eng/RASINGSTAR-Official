/**
 * Управление модальным окном RASINGSTAR
 */

const modalOverlay = document.getElementById('thanksModal');

// Функция для открытия (вызывается из collaboration.js)
function openThanksModal() {
    modalOverlay.style.display = 'flex';
    // Задержка в 10мс нужна, чтобы браузер успел применить display: flex перед началом анимации
    setTimeout(() => {
        modalOverlay.classList.add('active');
    }, 10);
}

// Функция для закрытия
function closeModal() {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        modalOverlay.style.display = 'none';
    }, 400); // Ждем окончания анимации (0.4s)
}

// Закрытие при клике на темную область вокруг окна
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Экспортируем функцию, если используешь модули, или просто оставляем глобальной
window.openThanksModal = openThanksModal;