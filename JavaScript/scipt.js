// --- 1. GESTIONE MENU HAMBURGER (Mobile) ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// --- 2. GESTIONE MODULO CONTATTI ---
const form = document.getElementById('contactForm');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const nome = document.getElementById('nome').value;
        alert('Gentile ' + nome + ', la tua prenotazione è stata ricevuta! Ti abbiamo inviato una email di conferma.');
        form.reset();
    });
}

// --- 3. ANIMAZIONI ALLO SCROLL (Intersection Observer) ---
// Questa è la parte magica che fa apparire gli elementi sfumando

// Selezioniamo tutti gli elementi che hanno la classe "hidden"
const hiddenElements = document.querySelectorAll('.hidden');

// Creiamo un "Osservatore" che controlla quando gli elementi entrano nello schermo
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // Se l'elemento è visibile (è entrato nello schermo)
        if (entry.isIntersecting) {
            // Aggiungi la classe "show" (che lo rende visibile con l'animazione)
            entry.target.classList.add('show');
        }
    });
});

// Diciamo all'osservatore di iniziare a guardare tutti gli elementi nascosti
hiddenElements.forEach((el) => observer.observe(el));