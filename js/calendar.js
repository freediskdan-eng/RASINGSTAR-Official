const eventsData = {
    "2026-01-25": {
        title: "Мероприятие организованное RASINGSTAR",
        description: "Закрытое мероприятие для резидентов. Показ новой экосистемы аксессуаров и тест-драйв гаджетов.",
        address: "Отмена организации мероприятия",
        image: "assets/mer/1.jpg"
    }
};

let currentMonthDate = new Date();

function renderCalendar() {
    const monthDisplay = document.getElementById('monthDisplay');
    const daysGrid = document.getElementById('calendarDays');
    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();

    monthDisplay.innerText = new Intl.DateTimeFormat('ru-RU', { 
        month: 'long', year: 'numeric' 
    }).format(currentMonthDate).replace(' г.', '').toUpperCase();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    daysGrid.innerHTML = '';
    const offset = firstDay === 0 ? 6 : firstDay - 1; // Коррекция Пн-Вс

    for (let i = 0; i < offset; i++) {
        daysGrid.innerHTML += '<div></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        dayDiv.innerText = day;

        if (eventsData[dateKey]) {
            dayDiv.classList.add('has-event');
            dayDiv.onclick = () => openEventModal(dateKey);
        }
        daysGrid.appendChild(dayDiv);
    }
}

function openEventModal(key) {
    const event = eventsData[key];
    const modal = document.getElementById('eventModal');
    
    document.getElementById('eventTitle').innerText = event.title;
    document.getElementById('eventDescription').innerText = event.description;
    document.getElementById('eventAddress').innerText = event.address;
    document.getElementById('eventImage').src = event.image;

    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('active');
    setTimeout(() => modal.style.display = 'none', 400);
}

// Кнопки копирования и управления
document.getElementById('copyAddress').onclick = function() {
    const addr = document.getElementById('eventAddress').innerText;
    navigator.clipboard.writeText(addr);
    const originalText = this.innerHTML;
    this.innerText = "Скопировано!";
    setTimeout(() => this.innerHTML = originalText, 2000);
};

document.getElementById('prevMonth').onclick = () => { currentMonthDate.setMonth(currentMonthDate.getMonth() - 1); renderCalendar(); };
document.getElementById('nextMonth').onclick = () => { currentMonthDate.setMonth(currentMonthDate.getMonth() + 1); renderCalendar(); };
document.querySelector('.close-event').onclick = closeEventModal;

window.onclick = (e) => { if (e.target.id === 'eventModal') closeEventModal(); };

document.addEventListener('DOMContentLoaded', renderCalendar);