
document.addEventListener("DOMContentLoaded", () => {

    // Função para trocar de tela
    function mostrarTela(id) {
        const telas = document.querySelectorAll(".tela");
        const destino = document.getElementById(id);

        if (!destino) {
            console.error("Tela não encontrada:", id);
            return;
        }

        telas.forEach(tela => {
            tela.classList.remove("ativa");
        });

        destino.classList.add("ativa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Botão do envelope: abre o menu
    const envelope = document.getElementById("abrir-envelope");

    if (envelope) {
        envelope.addEventListener("click", () => {
            mostrarTela("tela-menu");
        });
    }

    // Botões de navegação
    const botoes = document.querySelectorAll("[data-destino]");

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            const destino = botao.getAttribute("data-destino");
            mostrarTela(destino);
        });
    });

    // Começa mostrando apenas a primeira tela
    mostrarTela("tela-inicial");

});

