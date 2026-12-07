/*
 * LEC Produtos Artesanais — aviso de cookies (LGPD)
 * O Google Analytics só é carregado depois que a pessoa clica em "Aceitar".
 * A escolha fica salva neste navegador por 12 meses e pode ser mudada a qualquer momento
 * pelo botão "Preferências de cookies" no rodapé.
 */
(function () {
    'use strict';

    // TROQUE pelo ID de medição do GA4 da LEC (Admin > Fluxos de dados > ID de medição, começa com G-)
    var GA_ID = 'G-XXXXXXXXXX';
    var CHAVE = 'lec_cookies_v1';
    var VALIDADE = 365 * 24 * 60 * 60 * 1000;
    var carregado = false;
    var banner = null;
    var gaConfigurado = GA_ID.indexOf('XXXX') === -1;

    function lerEscolha() {
        try {
            var v = JSON.parse(localStorage.getItem(CHAVE));
            if (v && (v.escolha === 'aceito' || v.escolha === 'recusado') && Date.now() - v.em < VALIDADE) {
                return v.escolha;
            }
        } catch (e) { }
        return null;
    }

    function salvarEscolha(escolha) {
        try { localStorage.setItem(CHAVE, JSON.stringify({ escolha: escolha, em: Date.now() })); } catch (e) { }
    }

    function carregarAnalytics() {
        if (!gaConfigurado) return; // enquanto o ID não for colocado, nada é enviado
        window['ga-disable-' + GA_ID] = false;
        if (carregado) return;
        carregado = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA_ID);
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    }

    function apagarCookiesAnalytics() {
        window['ga-disable-' + GA_ID] = true;
        var partes = location.hostname.split('.');
        document.cookie.split(';').forEach(function (c) {
            var nome = c.split('=')[0].trim();
            if (nome !== '_ga' && nome !== '_gid' && nome.indexOf('_ga_') !== 0 && nome.indexOf('_gat') !== 0) return;
            var expira = '; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            document.cookie = nome + '=' + expira;
            for (var i = 0; i < partes.length - 1; i++) {
                document.cookie = nome + '=' + expira + '; domain=.' + partes.slice(i).join('.');
            }
        });
    }

    function atualizarStatus() {
        var e = lerEscolha();
        var texto = e === 'aceito' ? 'Cookies de estatística: aceitos neste navegador.'
            : e === 'recusado' ? 'Cookies de estatística: recusados neste navegador.'
                : 'Você ainda não fez uma escolha neste navegador.';
        Array.prototype.forEach.call(document.querySelectorAll('[data-cookies-status]'), function (el) {
            el.textContent = texto;
        });
    }

    function escolher(escolha) {
        salvarEscolha(escolha);
        if (escolha === 'aceito') carregarAnalytics(); else apagarCookiesAnalytics();
        esconder();
        atualizarStatus();
    }

    function criarBanner() {
        if (banner) return banner;
        banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-labelledby', 'cookie-titulo');
        banner.setAttribute('aria-describedby', 'cookie-texto');
        banner.hidden = true;
        banner.innerHTML =
            '<h2 id="cookie-titulo">Cookies e privacidade</h2>' +
            '<p id="cookie-texto">Usamos o Google Analytics para entender como o site é usado, por exemplo, quais produtos despertam mais interesse. ' +
            'Ele só é ativado se você aceitar. O site funciona normalmente se você recusar. ' +
            'Saiba mais na <a href="privacidade.html">Política de Privacidade</a>.</p>' +
            '<div class="cookie-actions">' +
            '<button type="button" class="cookie-btn" data-escolha="recusado">Recusar</button>' +
            '<button type="button" class="cookie-btn" data-escolha="aceito">Aceitar</button>' +
            '</div>';
        banner.addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('[data-escolha]');
            if (b) escolher(b.getAttribute('data-escolha'));
        });
        document.body.appendChild(banner);
        return banner;
    }

    function mostrar() { criarBanner().hidden = false; }
    function esconder() { if (banner) banner.hidden = true; }

    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('[data-cookies-preferencias]');
        if (el) { e.preventDefault(); mostrar(); }
    });

    var atual = lerEscolha();
    if (atual === 'aceito') carregarAnalytics();
    else if (atual === null) mostrar();
    atualizarStatus();
})();
