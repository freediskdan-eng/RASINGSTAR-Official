        /* Скрипт для закрытия мобильного меню при клике на ссылку */
        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', () => {
                const mobileMenu = document.getElementById('mobileMenu');
                const burger = document.getElementById('burgerToggle');
                if (mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    burger.classList.remove('active');
                }
            });
        });