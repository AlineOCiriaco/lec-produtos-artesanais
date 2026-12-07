function criarCard(produto) {
    const temPreco = typeof produto.preco === "number";
    const preco = temPreco
        ? "R$ " + produto.preco.toFixed(2).replace(".", ",")
        : (produto.precoTexto || "Sob consulta");
    const textoBotao = temPreco ? "Comprar" : "Pedir orçamento";
    const mensagem = encodeURIComponent("Olá! Tenho interesse em: " + produto.nome);
    const linkBotao = produto.link || `https://wa.me/5511972274081?text=${mensagem}`;
    const fotos = produto.fotos
        .map((foto, i) => `<img src="${foto}" alt="${produto.nome}, foto ${i + 1}" loading="lazy">`)
        .join("");

    return `
    <article class="card">
        <div class="card-imagem">
            <button class="seta seta-esq" aria-label="Foto anterior">‹</button>
            <div class="carrossel">
                ${fotos}
            </div>
            <button class="seta seta-dir" aria-label="Foto seguinte">›</button>
        </div>
        <h4>${produto.nome}</h4>
        <p>${produto.descricao}</p>
        <p class="preco">${preco}</p>
        <a href="${linkBotao}"
            class="btn" target="_blank" rel="noopener noreferrer">${textoBotao}</a>
    </article>
    `;
}

// Preenche cada grade do HTML (data-categoria) com os produtos daquela categoria
document.querySelectorAll("[data-categoria]").forEach(function (grade) {
    grade.innerHTML = produtos
        .filter(p => p.categoria === grade.dataset.categoria)
        .map(criarCard)
        .join("");
});

let menuToggle = document.querySelector('.menu-toggle');
let menu = document.querySelector('.menu');

menuToggle.addEventListener('click', function () {
    menu.classList.toggle('aberto');
});

document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () {
        menu.classList.remove('aberto');
    });
});

document.querySelectorAll('.card-imagem').forEach(function (bloco) {
    let carrossel = bloco.querySelector('.carrossel');

    bloco.querySelector('.seta-esq').addEventListener('click', function () {
        carrossel.scrollBy({ left: -carrossel.clientWidth, behavior: 'smooth' });
    });

    bloco.querySelector('.seta-dir').addEventListener('click', function () {
        carrossel.scrollBy({ left: carrossel.clientWidth, behavior: 'smooth' });
    });
});