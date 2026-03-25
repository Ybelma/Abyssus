// éléments pour le menu mobile
const burger = document.getElementById('burger-menu');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

// menu burger
const navSlide = () => {
    burger.addEventListener('click', () => {
        // afficher/masquer le menu
        nav.classList.toggle('nav-links-active');

        // animation des lignes du burger
        burger.classList.toggle('toggle');
    });
};

// fermer le menu mobile quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav.classList.contains('nav-links-active')) {
            nav.classList.remove('nav-links-active');
            burger.classList.remove('toggle');
        }
    });
});

// changer de style de la barre de nav
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 2px 10px rgba(102, 252, 241, 0.2)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

// Initialiser
navSlide();