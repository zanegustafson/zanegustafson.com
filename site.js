// Mobile menu toggle and footer year.
(function () {
    var button = document.querySelector('.menu-btn');
    var nav = document.getElementById('nav');
    if (button && nav) {
        button.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && nav.classList.contains('open')) {
                nav.classList.remove('open');
                button.setAttribute('aria-expanded', 'false');
                button.focus();
            }
        });
    }
    var year = document.getElementById('year');
    if (year) { year.textContent = new Date().getFullYear(); }
})();
