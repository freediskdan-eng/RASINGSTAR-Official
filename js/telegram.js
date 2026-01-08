const TOKEN = "8322398140:AAGcnnrg-P_GkG1S7YFasMIFAnoci829YvE";
const CHAT_ID = "6106801277";

// Функции модального окна
function openThanksModal() {
    const modal = document.getElementById('thanksModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeModal() {
    const modal = document.getElementById('thanksModal');
    modal.classList.remove('active');
    setTimeout(() => modal.style.display = 'none', 400);
}

// Отправка формы
document.getElementById('collabForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-submit-glow');
    btn.innerText = "ОТПРАВЛЯЕМ...";
    btn.disabled = true;

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const skill = document.getElementById('skill').value;
    const about = document.getElementById('about').value;

    const message = `<b>🚀 НОВАЯ ЗАЯВКА</b>\n\n👤 Имя: ${name}\n📞 Тел: ${phone}\n⚡ Навык: ${skill}\n📝 О себе: ${about}`;

    fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, parse_mode: 'html', text: message })
    })
    .then(res => {
        if(res.ok) {
            this.reset();
            openThanksModal();
        }
    })
    .finally(() => {
        btn.innerText = "Отправить заявку";
        btn.disabled = false;
    });
});