/*
 * POST /api/webhook
 * O Mercado Pago chama esta rota quando um pagamento muda de situação.
 * Aqui conferimos o pagamento direto na API do Mercado Pago (não confiamos no que veio na chamada)
 * e, se estiver APROVADO, mandamos um e-mail com o resumo do pedido para a Elaine.
 */
const crypto = require("crypto");
const { escaparHtml: h, moeda, enviarEmail } = require("../lib/loja.js");

function assinaturaValida(req, idPagamento) {
    const segredo = process.env.MP_WEBHOOK_SECRET;
    if (!segredo) return true; // sem segredo configurado, não verifica (ainda funciona, só é menos rígido)
    const cabecalho = String(req.headers["x-signature"] || "");
    const partes = Object.fromEntries(cabecalho.split(",").map((p) => p.trim().split("=")));
    if (!partes.ts || !partes.v1) return false;
    const id = /^[a-z0-9]+$/i.test(String(idPagamento)) ? String(idPagamento).toLowerCase() : String(idPagamento);
    const manifesto = "id:" + id + ";request-id:" + (req.headers["x-request-id"] || "") + ";ts:" + partes.ts + ";";
    const esperado = crypto.createHmac("sha256", segredo).update(manifesto).digest("hex");
    const a = Buffer.from(esperado), b = Buffer.from(partes.v1);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function montarEmail(pg) {
    const m = pg.metadata || {};
    const itens = String(m.itens_texto || "").split(" | ").filter(Boolean)
        .map((t) => "<li>" + h(t) + "</li>").join("") || "<li>(itens não informados)</li>";
    const zap = String(m.cliente_whatsapp || "");
    const linhaEnd = [m.entrega_endereco, m.entrega_complemento, m.entrega_bairro,
        (m.entrega_cidade || "") + (m.entrega_uf ? "/" + m.entrega_uf : ""), m.entrega_cep ? "CEP " + m.entrega_cep : ""]
        .filter((x) => x && String(x).trim()).map(h).join(" — ");
    return "<div style=\"font-family:Arial,sans-serif;color:#3b2616;max-width:560px\">" +
        "<h2>Nova venda no site 🎉</h2>" +
        "<p><strong>Pedido:</strong> " + h(m.pedido || pg.external_reference) + "<br>" +
        "<strong>Valor pago:</strong> " + h(moeda(pg.transaction_amount)) + " (" + h(pg.payment_method_id || "") + ")</p>" +
        "<h3>Itens</h3><ul>" + itens + "</ul>" +
        (Number(m.frete) > 0 ? "<p>Frete: " + h(moeda(m.frete)) + "</p>" : "<p>Frete: grátis</p>") +
        "<h3>Cliente</h3><p>" + h(m.cliente_nome) + "<br>" + h(m.cliente_email) + "<br>WhatsApp: " + h(zap) +
        (zap ? " — <a href=\"https://wa.me/55" + h(zap.replace(/\D/g, "")) + "\">abrir conversa</a>" : "") + "</p>" +
        "<h3>Entrega</h3><p>" + (linhaEnd || "(não informada)") + "</p>" +
        (m.observacoes ? "<h3>Observações do cliente</h3><p>" + h(m.observacoes) + "</p>" : "") +
        "<hr><p style=\"font-size:12px\">Os detalhes do pagamento estão no app do Mercado Pago. Este aviso foi enviado automaticamente pelo site.</p></div>";
}

module.exports = async function webhook(req, res) {
    try {
        const q = req.query || {};
        const b = (req.body && typeof req.body === "object") ? req.body : {};
        const tipo = b.type || b.topic || q.type || q.topic;
        const idPagamento = (b.data && b.data.id) || q["data.id"] || (q.topic === "payment" ? q.id : null);
        if (tipo !== "payment" || !idPagamento) return res.status(200).json({ ignorado: true });

        if (!assinaturaValida(req, idPagamento)) return res.status(401).json({ erro: "Assinatura inválida." });

        const token = process.env.MP_ACCESS_TOKEN;
        if (!token) { console.error("Faltou MP_ACCESS_TOKEN"); return res.status(500).json({ erro: "Sem configuração." }); }

        const r = await fetch("https://api.mercadopago.com/v1/payments/" + encodeURIComponent(idPagamento), {
            headers: { "Authorization": "Bearer " + token }
        });
        if (!r.ok) {
            console.error("Não consegui consultar o pagamento", idPagamento, r.status);
            return res.status(502).json({ erro: "Pagamento não encontrado agora." }); // o Mercado Pago tenta de novo
        }
        const pagamento = await r.json();
        if (pagamento.status !== "approved") return res.status(200).json({ ignorado: "status " + pagamento.status });

        const pedido = (pagamento.metadata && pagamento.metadata.pedido) || pagamento.external_reference || String(pagamento.id);
        await enviarEmail({
            assunto: "Nova venda no site — pedido " + pedido,
            html: montarEmail(pagamento),
            chaveUnica: "pagamento-" + pagamento.id // evita e-mail repetido se o Mercado Pago avisar duas vezes
        });
        return res.status(200).json({ ok: true });
    } catch (e) {
        console.error("Erro no webhook:", e.message);
        return res.status(500).json({ erro: "Erro interno." });
    }
};
