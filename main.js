const form = document.querySelector('form');
const successMessage = document.querySelector('.success-message');

let validateField = function (field) {
  let errorElement = field.type === 'radio' ?
    field.closest('fieldset').querySelector('.error-message') :
    field.parentElement.querySelector('.error-message');

  if (!field.validity.valid) {
    errorElement.textContent = field.dataset.error || 'This field is required'
    field.style.borderColor = 'hsl(0, 66%, 54%)';
    return false;
  }
  field.style.borderColor = 'hsl(186, 15%, 59%)';
  errorElement.textContent = '';
  return true;
}

form.querySelectorAll('input, textarea').forEach(input => {
  input.addEventListener('blur', function() {
    validateField(input);
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let isValid = true;

  let fields = form.querySelectorAll('input, textarea');
  fields.forEach(input => {
    if (!validateField(input))
      isValid = false;
  });
  
  if (isValid)
    successMessage.classList.remove('active');
  else {
    form.querySelector(':invalid').focus();
    successMessage.classList.add('active');
  }
});
