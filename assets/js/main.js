/* Abas de botões animados */
// 1. Pega todos os botões que têm o atributo data-target
const botoes = document.querySelectorAll('[data-target]');

// 2. Para cada botão encontrado, fica "escutando" o clique do usuário
botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
        // Descobre qual seção abrir lendo o valor de data-target (ex: "#projetos")
        const alvo = document.querySelector(botao.dataset.target);
        const conteudoAtual = document.querySelector('[data-content].menu-ativo');

        if (alvo === conteudoAtual) return;

        // Alternar botão ativo
        botoes.forEach((b) => b.classList.remove('menu-ativo'));
        botao.classList.add('menu-ativo');

        // Baixar opacidade
        conteudoAtual.classList.remove('show');

        conteudoAtual.addEventListener('transitionend', function handler() {
            conteudoAtual.classList.remove('menu-ativo');
            conteudoAtual.removeEventListener('transitionend', handler);

            // Exibir novo conteúdo com efeito de surgimento gradual
            alvo.classList.add('menu-ativo');

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    alvo.classList.add('show');
                });
            });
        });
    });
});


/* Aparecimento gradual ao carregar */
window.addEventListener('load', () => {
    const conteudoInicial = document.querySelector('[data-content].menu-ativo');
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            conteudoInicial.classList.add('show');
        });
    });
});

/* Animação do scrroll */
const sr = ScrollReveal({
    origin: 'right',
    distance: '200px',
    duration: 1500,
    delay: 300,
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    // reset: true, // repetir animação
});

sr.reveal(`.menu__principal`, {origin: 'top'});
sr.reveal(`.perfil`, {delay: 600});
sr.reveal(`.perfil__image`, {rotate: {z: -55}, scale: 0, delay: 900});
sr.reveal(`.perfil__saudacao`, {delay: 900});
sr.reveal(`.perfil__nome`, {delay: 1100});
sr.reveal(`.perfil__botoes`, {delay: 1300, scale: 0});
sr.reveal(`.perfil__dados .secao__titulo`, {delay: 1500});
sr.reveal(`.perfil__descricao`, {delay: 1700});
sr.reveal(`.menu__area`, {origin: 'left', delay: 2000});