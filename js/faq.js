document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', (e) => {
            // Если мы на мобильном устройстве (ширина меньше 768px)
            if (window.innerWidth <= 768) {
                const isActive = item.classList.contains('active');

                // Закрываем другие открытые вкладки (аккордеон)
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });

                // Если текущий был закрыт — открываем
                if (!isActive) {
                    item.classList.add('active');
                }
            }
        });
    });
});