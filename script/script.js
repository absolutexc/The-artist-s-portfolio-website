const scrollToTopBtn = document.getElementById('scrollToTop');

window.onscroll = function () {
    scrollToTopBtn.classList.toggle('show', window.pageYOffset > 700);
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// burger-menu

document.addEventListener('DOMContentLoaded', function () {
    // Создаем кнопку-бургер, если её нет
    if (!document.querySelector('.menu-toggle')) {
        const menuToggle = document.createElement('div');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<span></span>';

        // Вставляем бургер в контейнер с кнопками
        const controls = document.querySelector('.header__imgs');
        if (controls) {
            controls.appendChild(menuToggle);
        }
    }

    const menuBtn = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const menu = document.querySelector('.list-nav');

    if (!menuBtn || !nav) return;

    // Функция открытия/закрытия
    function toggleMenu() {
        menuBtn.classList.toggle('active');
        nav.classList.toggle('active');
    }

    // Клик по бургеру
    menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Закрытие при клике на ссылку
    const menuLinks = document.querySelectorAll('.nav__item');
    menuLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (nav.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Закрытие при клике вне меню
    document.addEventListener('click', function (e) {
        if (nav.classList.contains('active')) {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                toggleMenu();
            }
        }
    });

    // Закрытие при изменении размера окна
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            if (nav.classList.contains('active')) {
                toggleMenu();
            }
            document.body.style.overflow = '';
        }
    });
});