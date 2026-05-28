document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Menu Mobile (Hamburguer)
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        
        // Alterna o ícone de barras para o ícone de 'X' ao abrir
        const icon = mobileMenu.querySelector("i");
        if(navLinks.classList.contains("active")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }
    });

    // Fecha o menu ao clicar em qualquer link (útil para navegação interna)
    const links = document.querySelectorAll(".nav-links a");
    links.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            mobileMenu.querySelector("i").classList.replace("fa-xmark", "fa-bars");
        });
    });


    // 2. Interceptação do Formulário de Contato
    const form = document.getElementById("form-contato");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Impede a página de recarregar

        // Pega os valores inseridos
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;

        // Feedback profissional para o usuário
        alert(`Obrigado pelo contato, ${nome}! Sua mensagem simulada foi enviada com sucesso. Entraremos em contato pelo e-mail: ${email}.`);
        
        // Limpa o formulário
        form.reset();
    });
});