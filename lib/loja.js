// Funções de apoio das rotas /api (servidor da Vercel)

function escaparHtml(valor) {
    return String(valor == null ? "" : valor)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function moeda(valor) {
    return "R$ " + Number(valor).toFixed(2).replace(".", ",");
}

// Endereço do site. Usa SITE_URL se existir; senão, o endereço pelo qual a pessoa chegou.
function enderecoDoSite(req) {
    if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
    const proto = (req.headers["x-forwarded-proto"] || "https").split(",")[0];
    return proto + "://" + req.headers.host;
}

async function enviarEmail({ assunto, html, chaveUnica }) {
    const chave = process.env.RESEND_API_KEY;
    const destino = process.env.EMAIL_DESTINO;
    if (!chave || !destino) {
        console.error("E-mail NÃO enviado: faltam RESEND_API_KEY e/ou EMAIL_DESTINO na Vercel.");
        return false;
    }
    const resposta = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + chave,
            "Content-Type": "application/json",
            "Idempotency-Key": chaveUnica || ("email-" + Date.now())
        },
        body: JSON.stringify({
            from: process.env.EMAIL_REMETENTE || "Site LEC <onboarding@resend.dev>",
            to: [destino],
            subject: assunto,
            html: html
        })
    });
    if (!resposta.ok) {
        console.error("Falha ao enviar e-mail:", resposta.status, await resposta.text());
        throw new Error("Falha ao enviar e-mail");
    }
    return true;
}

module.exports = { escaparHtml, moeda, enderecoDoSite, enviarEmail };
