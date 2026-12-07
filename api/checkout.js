/*
 * POST /api/checkout
 * Recebe o carrinho e os dados de entrega, confere os preços NO SERVIDOR (nunca confia no preço
 * que vem do navegador) e cria o pagamento no Mercado Pago. Devolve o link para pagar.
 */
const produtos = require("../js/produtos.js");
const LOJA = require("../js/loja-config.js");
const { moeda, enderecoDoSite } = require("../lib/loja.js");

const soDigitos = (v) => String(v || "").replace(/\D/g, "");
const limpar = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);

function validarCliente(c) {
    if (!c || typeof c !== "object") return { erro: "Dados do cliente ausentes." };
    const cli = {
        nome: limpar(c.nome, 80),
        email: limpar(c.email, 120).toLowerCase(),
        whatsapp: soDigitos(c.whatsapp),
        cep: soDigitos(c.cep),
        endereco: limpar(c.endereco, 120),
        complemento: limpar(c.complemento, 60),
        bairro: limpar(c.bairro, 60),
        cidade: limpar(c.cidade, 60),
        uf: limpar(c.uf, 2).toUpperCase(),
        observacoes: String(c.observacoes == null ? "" : c.observacoes).trim().slice(0, 500)
    };
    if (cli.nome.length < 3) return { erro: "Informe seu nome completo." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cli.email)) return { erro: "Informe um e-mail válido." };
    if (cli.whatsapp.length < 10 || cli.whatsapp.length > 11) return { erro: "Informe o WhatsApp com DDD." };
    if (cli.cep.length !== 8) return { erro: "Informe o CEP com 8 números." };
    if (!cli.endereco || !cli.bairro || !cli.cidade) return { erro: "Preencha endereço, bairro e cidade." };
    if (!/^[A-Z]{2}$/.test(cli.uf)) return { erro: "Informe o estado com 2 letras (ex.: SP)." };
    return { cliente: cli };
}

function validarItens(lista) {
    if (!Array.isArray(lista) || lista.length === 0) return { erro: "O carrinho está vazio." };
    if (lista.length > LOJA.maxItensDiferentes) return { erro: "Itens demais no carrinho." };
    const porId = new Map();
    for (const it of lista) {
        const qtd = Number(it && it.qtd);
        if (!it || typeof it.id !== "string" || !Number.isInteger(qtd) || qtd < 1 || qtd > LOJA.maxQuantidade) {
            return { erro: "Há um item inválido no carrinho." };
        }
        porId.set(it.id, (porId.get(it.id) || 0) + qtd);
    }
    const itens = [];
    for (const [id, qtd] of porId) {
        const produto = produtos.find((p) => p.id === id);
        if (!produto || typeof produto.preco !== "number") {
            return { erro: "Um dos produtos não está mais disponível para compra online." };
        }
        itens.push({ produto, qtd: Math.min(qtd, LOJA.maxQuantidade) });
    }
    return { itens };
}

module.exports = async function checkout(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ erro: "Método não permitido." });
    }
    const token = process.env.MP_ACCESS_TOKEN;
    if (!token) return res.status(500).json({ erro: "O pagamento online ainda não foi ativado. Fale com a gente pelo WhatsApp." });

    let corpo = req.body;
    if (typeof corpo === "string") { try { corpo = JSON.parse(corpo); } catch (e) { corpo = null; } }
    if (!corpo) return res.status(400).json({ erro: "Pedido inválido." });

    const v1 = validarItens(corpo.itens);
    if (v1.erro) return res.status(400).json({ erro: v1.erro });
    const v2 = validarCliente(corpo.cliente);
    if (v2.erro) return res.status(400).json({ erro: v2.erro });
    if (corpo.aceitouTermos !== true) return res.status(400).json({ erro: "É preciso aceitar os termos de compra e a política de privacidade." });

    const { itens } = v1;
    const cli = v2.cliente;
    const site = enderecoDoSite(req);
    const pedido = "LEC-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();

    const subtotal = itens.reduce((s, i) => s + i.produto.preco * i.qtd, 0);
    const frete = Number(LOJA.frete) || 0;

    const [primeiroNome, ...resto] = cli.nome.split(" ");
    const preferencia = {
        items: itens.map((i) => ({
            id: i.produto.id,
            title: i.produto.nome.slice(0, 120),
            quantity: i.qtd,
            unit_price: i.produto.preco,
            currency_id: "BRL",
            picture_url: site + "/" + i.produto.fotos[0]
        })),
        payer: {
            name: primeiroNome,
            surname: resto.join(" "),
            email: cli.email,
            phone: { area_code: cli.whatsapp.slice(0, 2), number: cli.whatsapp.slice(2) }
        },
        external_reference: pedido,
        statement_descriptor: "LEC ARTESANAL",
        back_urls: {
            success: site + "/pedido.html?status=aprovado&pedido=" + pedido,
            pending: site + "/pedido.html?status=pendente&pedido=" + pedido,
            failure: site + "/pedido.html?status=falhou&pedido=" + pedido
        },
        auto_return: "approved",
        notification_url: site + "/api/webhook",
        metadata: {
            pedido: pedido,
            itens_texto: itens.map((i) => i.qtd + "x " + i.produto.nome + " (" + moeda(i.produto.preco) + ")").join(" | "),
            frete: frete,
            cliente_nome: cli.nome,
            cliente_email: cli.email,
            cliente_whatsapp: cli.whatsapp,
            entrega_cep: cli.cep,
            entrega_endereco: cli.endereco,
            entrega_complemento: cli.complemento,
            entrega_bairro: cli.bairro,
            entrega_cidade: cli.cidade,
            entrega_uf: cli.uf,
            observacoes: cli.observacoes
        }
    };
    if (frete > 0) preferencia.shipments = { cost: frete, mode: "not_specified" };

    try {
        const r = await fetch("https://api.mercadopago.com/checkout/preferences", {
            method: "POST",
            headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
            body: JSON.stringify(preferencia)
        });
        const dados = await r.json().catch(() => ({}));
        if (!r.ok || !dados.init_point) {
            console.error("Mercado Pago recusou a preferência:", r.status, JSON.stringify(dados).slice(0, 500));
            return res.status(502).json({ erro: "Não foi possível abrir o pagamento agora. Tente de novo ou chame no WhatsApp." });
        }
        return res.status(200).json({ url: dados.init_point, pedido: pedido, total: subtotal + frete });
    } catch (e) {
        console.error("Erro ao falar com o Mercado Pago:", e.message);
        return res.status(502).json({ erro: "Não foi possível abrir o pagamento agora. Tente de novo ou chame no WhatsApp." });
    }
};
