function initFAB() {
    const fabMain = document.getElementById('fabMain');
    const fabContainer = document.getElementById('fabContainer');

    fabMain.addEventListener('click', () => {
        fabContainer.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!fabContainer.contains(e.target)) fabContainer.classList.remove('active');
    });
}