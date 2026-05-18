const burger = document.getElementById('burger-menu');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

const navbar = document.getElementById('navbar');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-links-active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-links-active');
    });
});

window.addEventListener('scroll', () => {
    navbar.style.boxShadow =
        window.scrollY > 50
            ? "0 2px 10px rgba(102, 252, 241, 0.2)"
            : "none";
});

/* ---------------- LANGUES ---------------- */

const frBtn = document.getElementById('fr-btn');
const enBtn = document.getElementById('en-btn');

const texts = {
    fr: {
        hero: "Plongez dans les ténèbres. Un platformer 2D immersif par Shifugames.",
        btn: "Télécharger le jeu",
        nav: ["Accueil","Le Jeu","Le Projet","L'Équipe","Téléchargements","Ressources","Devlog"]
    },
    en: {
        hero: "Dive into the darkness. An immersive 2D platformer by Shifugames.",
        btn: "Download the game",
        nav: ["Home","Game","Project","Team","Downloads","Resources","Devlog"]
    }
};

function setLang(lang) {
    document.documentElement.lang = lang;

    document.querySelector('.hero-content p').textContent = texts[lang].hero;
    document.querySelector('.btn-primary').textContent = texts[lang].btn;

    const links = document.querySelectorAll('.nav-links a');
    links.forEach((el, i) => {
        el.textContent = texts[lang].nav[i];
    });
}

frBtn.addEventListener('click', () => setLang('fr'));
enBtn.addEventListener('click', () => setLang('en'));

setLang('fr');
