const input = document.querySelector('#name-input');
const spanName = document.querySelector('#name-output');

input.addEventListener('input', () => {
    const name = input.value.trim();
    spanName.textContent = name ? name : 'Anonymous';
});