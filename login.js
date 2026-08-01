document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.querySelector('.account-icon');
  if (trigger) {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      if (window.SIGNUP) {
        window.SIGNUP.openAuthModal();
      }
    });
  }
});
