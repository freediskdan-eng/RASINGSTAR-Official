const phone = document.getElementById('parallaxPhone');

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Эффект только для ПК
        const xAxis = (window.innerWidth / 2 - e.pageX) / 20;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 20;
        
        phone.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});

// Сброс при уходе мыши
document.addEventListener('mouseleave', () => {
    phone.style.transform = `rotateY(0deg) rotateX(0deg)`;
});