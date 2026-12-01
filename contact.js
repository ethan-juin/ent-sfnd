document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const btn = document.getElementById('sendform');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    status.className = '';
    status.textContent = 'En cours d\'envoi…';
    try {
      await emailjs.sendForm('service_zt4djlp', 'template_qfcjhvv', form);
      status.textContent = 'Message envoyé !';
      status.className = 'ok';
      form.reset();
    } catch (err) {
      status.textContent = "Erreur. Merci de réessayer !";
      status.className = 'error';
    } finally {
      btn.disabled = false;
    }
  });
});