document.getElementById('heroBtn').addEventListener('click', function() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

const psychoForm = document.getElementById('callbackPsycho');
psychoForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('psychoName').value.trim();
    const phone = document.getElementById('psychoPhone').value.trim();

    if (!name || !phone) {
        alert('Пожалуйста, заполните имя и контакт');
        return;
    }

    alert(`Спасибо, ${name}! Я напишу или позвоню в ближайшие 3 часа.`);
    psychoForm.reset();
});