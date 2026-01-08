document.addEventListener('DOMContentLoaded', () => {
    // 1. База данных ответов (10 категорий)
    const chatResponses = {
        // Покупки и Доставка
        shop_order: "Выберите товар в каталоге и нажмите 'Купить'.",
        shop_payment: "Мы принимаем оплату СБП.",
        del_time: "Доставка по городу 2-4 часа Стоимость 150 рублей. В другие регионы — 2-5 рабочих дней через СДЭК.",
        del_cost: "При заказе от 5000 рублей доставка бесплатная.",
        
        // Услуги и События
        serv_photo: "Профессиональная съемка от 3000₽/час. Запись за 2-3 дня до съемки.",
        serv_rent: "Мы сдаем технику в аренду под залог. Список камер — в разделе 'Магазин'.",
        ev_tournaments: "Турниры проходят каждые выходные. Регистрация в разделе 'События'.",
        ev_party: "Инвайты на вечеринки доступны только для участников статуса 'Family'.",
        
        // Карьера и Бизнес
        job_list: "Нам нужны контент-мейкеры и модераторы. См. раздел 'Работа'.",
        job_apply: "Отправьте свое резюме в Telegram @rasingstar_hr.",
        part_ads: "По вопросам рекламы: rasingstargroup@gmail.com.",
        part_dist: "Поставщикам или партнерам: +7 (995) (554) 79-11 или почта: rasingstargroup@gmail.com.",
        
        // Программа Family и Поддержка
        fam_join: "Статус 'Family' дает скидку 15%. Получить можно после 3-х покупок.",
        fam_bonus: "1 балл = 1 рубль. Можно оплатить до 30% стоимости заказа.",
        tech_site: "Попробуйте обновить страницу или очистить кэш браузера.",
        tech_account: "Забыли пароль? Нажмите 'Восстановить' в окне входа.",
        
        // Гарантия и О нас
        ref_policy: "Гарантия на технику — до первого подключения. Возврат возможен в течение 1 дня.",
        ref_status: "Проверить статус возврата можно у оператора в Telegram.",
        about_story: "RASINGSTAR — это экосистема для геймеров и творцов и просто хороших людей, созданная в 2025 году.",
        about_location: "Петрозаводск. Ежедневно с 10:00 до 22:00."
    };

    // 2. Поиск элементов
    const chatDisplay = document.getElementById('staticChatContent');
    const chatBtns = document.querySelectorAll('.chat-btn');

    // 3. Основная логика
    if (chatDisplay && chatBtns.length > 0) {
        
        chatBtns.forEach(btn => {
            // Использование .onclick предотвращает дублирование событий
            btn.onclick = function() {
                const type = this.getAttribute('data-type');
                const questionText = this.innerText;
                const answerText = chatResponses[type] || "Свяжитесь с оператором для уточнения.";

                // Добавляем сообщение пользователя
                addMessage(questionText, 'user-message');

                // Имитация задержки ответа бота (600 мс)
                setTimeout(() => {
                    addMessage(answerText, 'bot-message');
                }, 600);
            };
        });
    }

    // 4. Функция добавления сообщения
    function addMessage(text, className) {
        if (!chatDisplay) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${className}`;
        messageDiv.innerText = text;
        
        chatDisplay.appendChild(messageDiv);

        // Плавная прокрутка вниз
        chatDisplay.scrollTo({
            top: chatDisplay.scrollHeight,
            behavior: 'smooth'
        });
    }
});