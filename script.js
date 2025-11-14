document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    hamburger.addEventListener('click', function() {
        nav.classList.toggle('active');
    });

    // Закрытие меню при клике вне его области
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
            nav.classList.remove('active');
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Получаем связанную панель тела
            const body = header.nextElementSibling;

            // Меняем состояние
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            header.setAttribute('aria-expanded', !isExpanded);

            // Обновляем иконку
            const icon = header.querySelector('.accordion-icon');
            icon.textContent = isExpanded ? '+' : '−';

            // Анимируем высоту
            if (!isExpanded) {
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                body.style.maxHeight = '0';
            }
        });
    });

    // Закрытие при нажатии вне аккордеона (опционально)
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.accordion')) {
            accordionHeaders.forEach(header => {
                if (header.getAttribute('aria-expanded') === 'true') {
                    header.setAttribute('aria-expanded', 'false');
                    const body = header.nextElementSibling;
                    body.style.maxHeight = '0';
                    const icon = header.querySelector('.accordion-icon');
                    icon.textContent = '+';
                }
            });
        }
    });
});
