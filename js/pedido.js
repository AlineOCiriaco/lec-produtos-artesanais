/*
 * Página que o Mercado Pago abre quando a pessoa termina (ou desiste) do pagamento.
 * Endereço: pedido.html?status=aprovado|pendente|falhou&pedido=LEC-XXXX
 */
(function () {
    "use strict";
    var params = new URLSearchParams(window.location.search);
    var status = params.get("status");
    var pedido = (params.get("pedido") || "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 30);

    var titulo = document.getElementById("pedido-titulo");
    var msg = document.getElementById("pedido-mensagem");
    var codigo = document.getElementById("pedido-codigo");
    var zap = "https://wa.me/5511972274081?text=" + encodeURIComponent("Olá! Fiz um pedido no site." + (pedido ? " Código: " + pedido : ""));

    function limparCarrinho() {
        try { localStorage.removeItem("lec_carrinho_v1"); } catch (e) { }
    }

    function registrarCompra() {
        // Envia o evento "purchase" ao Analytics uma única vez, só no navegador que criou o pedido.
        try {
            var salvo = JSON.parse(localStorage.getItem("lec_ultimo_pedido"));
            if (!salvo || salvo.pedido !== pedido || sessionStorage.getItem("lec_compra_" + pedido)) return;
            sessionStorage.setItem("lec_compra_" + pedido, "1");
            if (typeof window.gtag === "function") {
                window.gtag("event", "purchase", { transaction_id: pedido, currency: "BRL", value: salvo.total });
            }
        } catch (e) { }
    }

    if (status === "aprovado") {
        titulo.textContent = "Pagamento aprovado! Obrigada pela compra 💛";
        msg.innerHTML = "<p>Recebemos o seu pedido. Em breve a LEC entra em contato pelo WhatsApp para confirmar o prazo de produção e de entrega.</p>" +
            "<p>Se tiver qualquer dúvida, <a href=\"" + zap + "\" target=\"_blank\" rel=\"noopener noreferrer\">fale com a gente</a>.</p>";
        limparCarrinho();
        window.addEventListener("load", function () { setTimeout(registrarCompra, 1500); });
    } else if (status === "pendente") {
        titulo.textContent = "Estamos aguardando o pagamento";
        msg.innerHTML = "<p>Seu pedido foi criado e falta a confirmação do pagamento (por exemplo, Pix ou boleto ainda não compensados). Assim que for aprovado, a LEC recebe o aviso e entra em contato.</p>" +
            "<p>Dúvidas? <a href=\"" + zap + "\" target=\"_blank\" rel=\"noopener noreferrer\">Chame no WhatsApp</a>.</p>";
        limparCarrinho();
    } else {
        titulo.textContent = "O pagamento não foi concluído";
        msg.innerHTML = "<p>Nada foi cobrado e o seu carrinho continua guardado. Você pode tentar de novo quando quiser.</p>" +
            "<p><a href=\"carrinho.html\" class=\"btn\">Voltar ao carrinho</a></p>" +
            "<p>Precisa de ajuda? <a href=\"" + zap + "\" target=\"_blank\" rel=\"noopener noreferrer\">Chame no WhatsApp</a>.</p>";
    }

    if (pedido) { codigo.textContent = "Código do pedido: " + pedido; codigo.hidden = false; }
})();
