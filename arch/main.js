// Nav start
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');

    hamburger.setAttribute(
        'aria-expanded',
        navbar.classList.contains('active')
    );
});

// Nav end