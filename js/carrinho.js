/*
 * Carrinho de compras da LEC (funciona em todas as páginas).
 * O carrinho fica guardado só no navegador da pessoa (localStorage). Nada é enviado antes do pagamento.
 * Precisa que js/produtos.js e js/loja-config.js sejam carregados antes.
 */
(function () {
    "use strict";

    var CHAVE = "lec_carrinho_v1";
    var CHAVE_PEDIDO = "lec_ultimo_pedido";

    // Pagamento desligado (js/loja-config.js): esconde tudo o que é do carrinho e não ativa nada.
    if (!LOJA.pagamentoAtivo) {
        Array.prototype.forEach.call(document.querySelectorAll("[data-so-pagamento]"), function (el) { el.hidden = true; });
        return;
    }

    function moeda(valor) { return "R$ " + Number(valor).toFixed(2).replace(".", ","); }
    function achar(id) { return produtos.find(function (p) { return p.id === id; }); }
    function comprarOnline(p) { return p && typeof p.preco === "number"; }

    function ler() {
        try {
            var lista = JSON.parse(localStorage.getItem(CHAVE));
            if (Array.isArray(lista)) {
                return lista.filter(function (i) {
                    return i && Number.isInteger(i.qtd) && i.qtd > 0 && comprarOnline(achar(i.id));
                });
            }
        } catch (e) { }
        return [];
    }

    function salvar(lista) {
        try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) { }
        atualizarContador();
    }

    function quantidadeTotal() {
        return ler().reduce(function (s, i) { return s + i.qtd; }, 0);
    }

    function subtotal() {
        return ler().reduce(function (s, i) { return s + achar(i.id).preco * i.qtd; }, 0);
    }

    function atualizarContador() {
        var n = quantidadeTotal();
        Array.prototype.forEach.call(document.querySelectorAll("[data-carrinho-contador]"), function (el) {
            el.textContent = n;
        });
    }

    function evento(nome, params) {
        if (typeof window.gtag === "function") window.gtag("event", nome, params);
    }

    function itemGa(p, qtd) {
        return { item_id: p.id, item_name: p.nome, item_category: p.categoria, price: p.preco, quantity: qtd };
    }

    function aviso(texto) {
        var t = document.querySelector(".toast-carrinho");
        if (!t) {
            t = document.createElement("div");
            t.className = "toast-carrinho";
            t.setAttribute("role", "status");
            document.body.appendChild(t);
        }
        t.textContent = texto;
        t.classList.add("visivel");
        clearTimeout(aviso.timer);
        aviso.timer = setTimeout(function () { t.classList.remove("visivel"); }, 2200);
    }

    function adicionar(id) {
        var p = achar(id);
        if (!comprarOnline(p)) return;
        var lista = ler();
        var item = lista.find(function (i) { return i.id === id; });
        if (item) { item.qtd = Math.min(item.qtd + 1, LOJA.maxQuantidade); } else { lista.push({ id: id, qtd: 1 }); }
        salvar(lista);
        aviso("Adicionado ao carrinho: " + p.nome);
        evento("add_to_cart", { currency: "BRL", value: p.preco, items: [itemGa(p, 1)] });
    }

    function mudarQuantidade(id, delta) {
        var lista = ler();
        var item = lista.find(function (i) { return i.id === id; });
        if (!item) return;
        item.qtd += delta;
        if (item.qtd < 1) lista = lista.filter(function (i) { return i.id !== id; });
        if (item.qtd > LOJA.maxQuantidade) item.qtd = LOJA.maxQuantidade;
        salvar(lista);
    }

    function remover(id) {
        salvar(ler().filter(function (i) { return i.id !== id; }));
    }

    function limpar() { salvar([]); }

    window.Carrinho = { ler: ler, adicionar: adicionar, limpar: limpar, subtotal: subtotal, moeda: moeda };

    // Botões "Adicionar ao carrinho" dos cards (funciona também nos cards criados depois pelo JS)
    document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-add-carrinho]");
        if (b) adicionar(b.getAttribute("data-add-carrinho"));
    });

    atualizarContador();

    /* ---------- Página do carrinho (carrinho.html) ---------- */
    var pagina = document.getElementById("carrinho-pagina");
    if (!pagina) return;

    var elVazio = document.getElementById("carrinho-vazio");
    var elConteudo = document.getElementById("carrinho-conteudo");
    var elItens = document.getElementById("carrinho-itens");
    var elResumo = document.getElementById("carrinho-resumo");
    var form = document.getElementById("form-pedido");
    var elErro = document.getElementById("form-erro");
    var botao = document.getElementById("btn-pagar");

    function desenhar() {
        var lista = ler();
        elVazio.hidden = lista.length > 0;
        elConteudo.hidden = lista.length === 0;
        if (lista.length === 0) return;

        elItens.innerHTML = lista.map(function (i) {
            var p = achar(i.id);
            return '<li class="carrinho-item" data-id="' + p.id + '">' +
                '<img src="' + p.fotos[0] + '" alt="' + p.nome + '">' +
                '<div class="carrinho-item-info">' +
                '<p class="carrinho-item-nome">' + p.nome + '</p>' +
                '<p class="carrinho-item-preco">' + moeda(p.preco) + ' cada</p>' +
                '<div class="carrinho-qtd">' +
                '<button type="button" data-acao="menos" aria-label="Diminuir quantidade">−</button>' +
                '<span aria-live="polite">' + i.qtd + '</span>' +
                '<button type="button" data-acao="mais" aria-label="Aumentar quantidade">+</button>' +
                '<button type="button" class="carrinho-remover" data-acao="remover">Remover</button>' +
                '</div></div>' +
                '<p class="carrinho-item-total">' + moeda(p.preco * i.qtd) + '</p>' +
                '</li>';
        }).join("");

        var sub = subtotal();
        var frete = Number(LOJA.frete) || 0;
        elResumo.innerHTML =
            '<p><span>Produtos</span><span>' + moeda(sub) + '</span></p>' +
            '<p><span>' + LOJA.freteTexto + '</span><span>' + (frete > 0 ? moeda(frete) : "R$ 0,00") + '</span></p>' +
            '<p class="carrinho-total"><span>Total</span><span>' + moeda(sub + frete) + '</span></p>';
    }

    elItens.addEventListener("click", function (e) {
        var b = e.target.closest("[data-acao]");
        if (!b) return;
        var id = b.closest(".carrinho-item").getAttribute("data-id");
        var acao = b.getAttribute("data-acao");
        if (acao === "mais") mudarQuantidade(id, 1);
        else if (acao === "menos") mudarQuantidade(id, -1);
        else remover(id);
        desenhar();
    });

    function mostrarErro(texto) {
        elErro.textContent = texto;
        elErro.hidden = false;
        elErro.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        elErro.hidden = true;
        var lista = ler();
        if (lista.length === 0) { desenhar(); return; }
        if (!form.reportValidity()) return;

        var dados = new FormData(form);
        var corpo = {
            itens: lista,
            cliente: {
                nome: dados.get("nome"), email: dados.get("email"), whatsapp: dados.get("whatsapp"),
                cep: dados.get("cep"), endereco: dados.get("endereco"), complemento: dados.get("complemento"),
                bairro: dados.get("bairro"), cidade: dados.get("cidade"), uf: dados.get("uf"),
                observacoes: dados.get("observacoes")
            },
            aceitouTermos: dados.get("termos") === "on"
        };

        botao.disabled = true;
        var textoOriginal = botao.textContent;
        botao.textContent = "Abrindo o pagamento...";

        fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(corpo)
        }).then(function (r) {
            return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, dados: d }; });
        }).then(function (res) {
            if (!res.ok || !res.dados.url) {
                throw new Error(res.dados.erro || "Não foi possível abrir o pagamento agora. Tente de novo ou chame no WhatsApp.");
            }
            try {
                localStorage.setItem(CHAVE_PEDIDO, JSON.stringify({ pedido: res.dados.pedido, total: res.dados.total }));
            } catch (e) { }
            evento("begin_checkout", {
                currency: "BRL", value: res.dados.total,
                items: lista.map(function (i) { return itemGa(achar(i.id), i.qtd); })
            });
            window.location.href = res.dados.url;
        }).catch(function (erro) {
            botao.disabled = false;
            botao.textContent = textoOriginal;
            mostrarErro(erro.message);
        });
    });

    desenhar();
    if (ler().length > 0) {
        evento("view_cart", {
            currency: "BRL", value: subtotal(),
            items: ler().map(function (i) { return itemGa(achar(i.id), i.qtd); })
        });
    }
})();
