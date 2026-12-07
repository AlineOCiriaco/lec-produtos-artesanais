/*
 * Configurações da loja — usado pelo carrinho (navegador) e pelas funções do servidor (api/).
 * Para mudar o frete, altere só aqui.
 */
const LOJA = {
    // CHAVE LIGA/DESLIGA do pagamento online. Deixe false até configurar o Mercado Pago, o Resend e as
    // variáveis na Vercel (e testar uma compra). Com false, os produtos vão para o WhatsApp e o carrinho some.
    pagamentoAtivo: false,
    frete: 0,                      // valor fixo do frete em reais. 0 = frete grátis. CONFIRMAR com a Elaine.
    freteTexto: "Frete grátis",    // texto mostrado no carrinho. Ex.: "Frete fixo" quando o valor for maior que 0.
    maxItensDiferentes: 40,
    maxQuantidade: 99
};

if (typeof module !== "undefined") { module.exports = LOJA; }
