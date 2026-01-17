const password = document.getElementById('password');
const strengthText = document.getElementById('strength');


if (password && strengthText) {
    password.addEventListener('input', () => {
        const value = password.value || '';
        let strength = 0;

        if (value.length >= 8) strength++;
        if (/[A-Z]/.test(value)) strength++;
        if (/[0-9]/.test(value)) strength++;
        if (/[^A-Za-z0-9]/.test(value)) strength++;

        if (strength === 0) {
            strengthText.textContent = 'Too short';
            strengthText.style.color = 'gray';
        } else if (strength === 1) {
            strengthText.textContent = 'Weak';
            strengthText.style.color = 'red';
        } else if (strength === 2) {
            strengthText.textContent = 'Medium';
            strengthText.style.color = 'orange';
        } else {
            strengthText.textContent = 'Strong';
            strengthText.style.color = 'green';
        }
    });
} else {
    console.warn('password or strength element not found in DOM');
}
