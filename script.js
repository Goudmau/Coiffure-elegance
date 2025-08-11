// ANIMATION AU SCROLL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

document.querySelectorAll('.services-section, .presentation, form').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

// FORMULAIRE : Message de confirmation simple
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // empêche l'envoi réel
    alert("Merci pour votre message ! Nous vous répondrons rapidement.");
    form.reset();
  });
}
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('active');
  document.body.classList.toggle('menu-open'); // active le padding-top pour pousser le contenu
});
