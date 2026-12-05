const signupForm = document.getElementById('myForm');

if (signupForm) {
  const status = document.getElementById('message');

  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';

    if (!signupForm.reportValidity()) return;

    const firstName = new FormData(signupForm).get('firstname').trim();
    status.textContent = `Thanks, ${firstName}! Your form is working. This demo site does not send or store your information.`;
    signupForm.reset();
  });
}
