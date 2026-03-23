document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('projectModal');
    const iframe = document.getElementById('projectFrame');
    const closeBtn = document.querySelector('.close-modal');
    const projectCards = document.querySelectorAll('.project-card');

    // Abre o modal ao clicar em qualquer card
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            openProject(url);
        });
    });

    function openProject(url) {
        iframe.src = url;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Impede o scroll do fundo
    }

    function closeProject() {
        modal.style.display = 'none';
        iframe.src = '';
        document.body.style.overflow = 'auto'; // Reativa o scroll
    }

    // Evento para fechar no botão X
    closeBtn.addEventListener('click', closeProject);

    // Fechar ao clicar fora da janela do site (no fundo preto)
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeProject();
        }
    });

    // Fechar com a tecla ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeProject();
        }
    });
});