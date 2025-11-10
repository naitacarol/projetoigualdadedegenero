// Acordeão: abrir seção ao clicar e fechar as outras
const headers = document.querySelectorAll('.section-header');

headers.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;

        // Fechar todas as seções abertas, exceto a clicada
        document.querySelectorAll('.section-content').forEach(section => {
            if(section !== content){
                section.style.maxHeight = null;
                section.classList.remove('open');
            }
        });

        // Alternar a seção clicada
        if(content.style.maxHeight){
            content.style.maxHeight = null;
            content.classList.remove('open');
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            content.classList.add('open');
        }
    });
});

// Formulário de feedback
const form = document.getElementById('feedbackForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(event){
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    if(nome && email && mensagem){
        successMessage.style.display = 'block';
        form.reset();
    } else {
        alert('Por favor, preencha todos os campos.');
    }
});
