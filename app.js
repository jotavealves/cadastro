(function () {
  const form = document.getElementById('secureForm');
  const loader = document.getElementById('loaderOverlay');
  const message = document.getElementById('message');
  const counter = document.getElementById('messageCounter');
  const limit = 250;

  if (message && counter) {
    const updateCounter = () => {
      const remaining = limit - message.value.length;
      counter.textContent = `${message.value.length}/${limit} caracteres`;
      counter.style.color = remaining < 20 ? '#ff8686' : '';
    };

    message.addEventListener('input', updateCounter);
    updateCounter();
  }

  const showError = (input, text) => {
    const target = document.querySelector(`[data-error-for="${input.name}"]`);
    if (target) target.textContent = text;
    input.setAttribute('aria-invalid', 'true');
  };

  const clearError = (input) => {
    const target = document.querySelector(`[data-error-for="${input.name}"]`);
    if (target) target.textContent = '';
    input.removeAttribute('aria-invalid');
  };

  const nameRegex = /^[\p{L}][\p{L}\p{M}\s'\-]*[\p{L}]$/u;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRules = {
    upper: /[A-Z]/,
    lower: /[a-z]/,
    digit: /\d/,
    special: /[^a-zA-Z0-9]/,
  };

  const validate = () => {
    const fields = Array.from(form.querySelectorAll('[data-validate]'));
    let valid = true;

    fields.forEach((field) => clearError(field));

    const name = form.name;
    const email = form.email;
    const password = form.password;
    const messageField = form.message;

    const nameValue = name.value.trim().replace(/\s+/g, ' ');
    if (!nameValue) {
      showError(name, 'O nome é obrigatório.');
      valid = false;
    } else if (nameValue.length < 2) {
      showError(name, 'O nome deve ter no mínimo 2 caracteres.');
      valid = false;
    } else if (nameValue.length > 100) {
      showError(name, 'O nome deve ter no máximo 100 caracteres.');
      valid = false;
    } else if (!nameRegex.test(nameValue)) {
      showError(name, 'O nome deve conter apenas letras, espaços, hífen ou apóstrofo.');
      valid = false;
    }

    const emailValue = email.value.trim();
    if (!emailValue) {
      showError(email, 'O e-mail é obrigatório.');
      valid = false;
    } else if (!emailRegex.test(emailValue)) {
      showError(email, 'O e-mail informado não possui um formato válido.');
      valid = false;
    } else if (emailValue.length > 255) {
      showError(email, 'O e-mail deve ter no máximo 255 caracteres.');
      valid = false;
    }

    const passwordValue = password.value;
    if (!passwordValue) {
      showError(password, 'A senha é obrigatória.');
      valid = false;
    } else if (passwordValue.length < 8) {
      showError(password, 'A senha deve ter no mínimo 8 caracteres.');
      valid = false;
    } else if (passwordValue.length > 64) {
      showError(password, 'A senha deve ter no máximo 64 caracteres.');
      valid = false;
    } else if (!passwordRules.lower.test(passwordValue)) {
      showError(password, 'A senha deve conter ao menos uma letra minúscula.');
      valid = false;
    } else if (!passwordRules.upper.test(passwordValue)) {
      showError(password, 'A senha deve conter ao menos uma letra maiúscula.');
      valid = false;
    } else if (!passwordRules.digit.test(passwordValue)) {
      showError(password, 'A senha deve conter ao menos um número.');
      valid = false;
    } else if (!passwordRules.special.test(passwordValue)) {
      showError(password, 'A senha deve conter ao menos um caractere especial.');
      valid = false;
    }

    const messageValue = messageField.value.trim();
    if (!messageValue) {
      showError(messageField, 'A mensagem é obrigatória.');
      valid = false;
    } else if (messageValue.length < 3) {
      showError(messageField, 'A mensagem deve ter no mínimo 3 caracteres.');
      valid = false;
    } else if (messageValue.length > limit) {
      showError(messageField, 'A mensagem deve ter no máximo 250 caracteres.');
      valid = false;
    }

    return valid;
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      if (!validate()) {
        event.preventDefault();
        return;
      }

      if (loader) {
        loader.classList.add('active');
      }
    });

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach((input) => {
      input.addEventListener('input', () => clearError(input));
      input.addEventListener('blur', () => validate());
    });
  }
})();
