/* ==========================================
   VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   ========================================== */

// Aguarda o carregamento do DOM e escuta o envio do formulário
document.getElementById('formContato').addEventListener('submit', function(event) {
    
    // 1. Impede o envio padrão (evita que a página recarregue)
    event.preventDefault();

    // 2. Captura os elementos e valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const feedback = document.getElementById('feedback');

    // 3. Validação de campos vazios
    if (nome === "" || email === "" || mensagem === "") {
        feedback.innerText = "⚠️ Por favor, preencha todos os campos.";
        feedback.style.color = "red";
        return; // Interrompe a execução aqui
    }

    // 4. Validação de formato de e-mail (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        feedback.innerText = "📧 Por favor, insira um e-mail válido.";
        feedback.style.color = "red";
        return;
    }

    // 5. Sucesso: Simula o envio e dá o feedback ao usuário
    feedback.innerText = `✅ Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
    feedback.style.color = "green";

    // 6. Limpa o formulário automaticamente
    this.reset(); 
});