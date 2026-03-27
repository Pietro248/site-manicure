function preencherServico(nome) {
    document.getElementById('agendar').scrollIntoView();
}

document.getElementById('formAgendamento').onsubmit = function (e) {
    e.preventDefault();

    // Captura os valores preenchidos no formulário
    const nome = this.querySelector('input[type="text"]').value;
    const dataInput = this.querySelector('input[type="date"]').value;
    const horario = this.querySelector('select[required]').value;
    const servico = document.getElementById('selectServico').options[document.getElementById('selectServico').selectedIndex].text;

    // Formata a data para o padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = dataInput.split('-').reverse().join('/');

    // Monta a mensagem profissional para a Thay
    const mensagem = `Olá Thay!  Me chamo ${nome}. 
Gostaria de agendar o serviço: ${servico}
Data: ${dataFormatada}
Horário: ${horario}`;

    // Número da Thay: 55 61 98487-0533
    const linkWhatsApp = `https://wa.me/5561984870533?text=${encodeURIComponent(mensagem)}`;

    // Abre o WhatsApp direto
    window.open(linkWhatsApp, '_blank');
};
// Criamos um "observador" para detectar quando o elemento aparece na tela
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Adiciona a classe que mostra o conteúdo
        }
    });
}, {
    threshold: 0.1 // O efeito começa quando 10% da seção aparece
});

// Selecionamos tudo que tem a classe 'hidden' e mandamos o observador vigiar
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Ajusta a altura por causa do menu fixo
                behavior: 'smooth'
            });
        }
    });
});
function abrirModal() {
    document.getElementById('modalAvaliacao').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modalAvaliacao').style.display = 'none';
}

// Fecha o modal se clicar fora da caixa branca
window.onclick = function (event) {
    let modal = document.getElementById('modalAvaliacao');
    if (event.target == modal) {
        fecharModal();
    }
}
// Substitua a lógica do formAvaliacao por esta:
document.getElementById('formAvaliacao').onsubmit = function (e) {
    e.preventDefault();

    // Captura os dados
    const nome = this.querySelector('input[type="text"]').value;
    const texto = this.querySelector('textarea').value;
    const nota = this.querySelector('select').value.split(' ')[0];

    // Cria o novo card
    const novoCard = document.createElement('div');
    novoCard.className = 'card-depoimento'; // Mantém o estilo dos outros
    novoCard.style.animation = "fadeIn 0.8s ease forwards"; // Adiciona a animação de entrada

    novoCard.innerHTML = `
        <div class="estrelas">${nota}</div>
        <h3>${nome}</h3>
        <span class="status-cliente">Cliente Recente</span>
        <p>"${texto}"</p>
    `;

    // Adiciona no topo da lista de avaliações
    document.getElementById('containerDepoimentos').prepend(novoCard);

    // Fecha e limpa
    fecharModal();
    this.reset();
};
function scrollCarousel(direction) {
    const container = document.getElementById('containerDepoimentos');
    const scrollAmount = 350; // Largura do card + gap
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}
