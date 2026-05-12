// ===========================
//  SARAYA — Main JS
// ===========================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Email signup (page d'accueil)
const emailForm = document.getElementById('email-form');
if (emailForm) {
  emailForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = this.querySelector('input[type="email"]');
    const btn = this.querySelector('button');
    if (!input.value) return;
    btn.textContent = 'Merci ! ✦';
    btn.style.background = '#1A5FAD';
    input.value = '';
    input.placeholder = 'On te prévient dès le lancement !';
    // TODO: connecter à un service email (Mailchimp, Brevo, etc.)
  });
}
