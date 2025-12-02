// Accessibilitat: actualitza l'any automàticament
document.getElementById('any').textContent = new Date().getFullYear();

// Efecte vinyeta dinàmica que segueix el ratolí
document.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--x', e.clientX + 'px');
    document.body.style.setProperty('--y', e.clientY + 'px');
});
