const choices = document.querySelector('.choices');
const comparison = document.querySelector('.comparison table');

choices.hidden = false;
choices.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => {
    choices.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    comparison.setAttribute('aria-label', `Contact ${index + 1} in new and mixed conditions`);
    comparison.querySelectorAll('img').forEach((image) => {
      image.src = image.src.replace(/\/\d+-/, `/${index}-`);
    });
  });
});
