/*
 * LEC Produtos Artesanais — monitoramento de interesse e contatos (Google Analytics 4)
 * Não altera o HTML: observa a página e envia eventos pelo gtag (que só existe depois do aceite dos cookies).
 *
 * Eventos enviados:
 *   whatsapp_click   - clique em qualquer link do WhatsApp (com o produto, quando vier de um card)
 *   quote_click      - clique em "Pedir orçamento" de um produto
 *   buy_click        - clique em "Comprar" (link de pagamento) de um produto
 *   email_click / instagram_click - cliques de contato
 *   photo_next       - uso das setas do carrossel de fotos
 *   category_open    - categoria de produtos aberta pela pessoa (ex.: Velas de oratório)
 *   category_view    - categoria de produtos vista (uma vez por visita)
 *   section_view     - seção vista (uma vez por visita)
 */
(function () {
    'use strict';

    function enviar(nome, params) {
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', nome, params || {});
    }

    function local(el) {
        if (el.closest('.hero-botoes')) return 'topo';
        if (el.closest('#personalizados')) return 'personalizados';
        if (el.closest('#contato')) return 'contato';
        if (el.closest('footer')) return 'rodape';
        if (el.closest('.card')) return 'card_produto';
        return 'pagina';
    }

    function produtoDoCard(el) {
        var card = el.closest('.card');
        if (!card) return null;
        var titulo = card.querySelector('h4');
        var grade = card.closest('[data-categoria]');
        return {
            product_name: titulo ? titulo.textContent.trim() : '',
            product_category: grade ? grade.getAttribute('data-categoria') : ''
        };
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (a) {
            var h = a.getAttribute('href') || '';
            var p = { link_location: local(a) };
            var prod = produtoDoCard(a);
            if (prod) { p.product_name = prod.product_name; p.product_category = prod.product_category; }

            if (prod && a.classList.contains('btn')) {
                var texto = (a.textContent || '').trim().toLowerCase();
                if (h.indexOf('wa.me') === -1 && texto.indexOf('comprar') !== -1) enviar('buy_click', p);
                else if (texto.indexOf('orçamento') !== -1) enviar('quote_click', p);
            }
            if (h.indexOf('wa.me') !== -1 || h.indexOf('api.whatsapp.com') !== -1) enviar('whatsapp_click', p);
            else if (h.indexOf('mailto:') === 0) enviar('email_click', p);
            else if (h.indexOf('instagram.com') !== -1) enviar('instagram_click', p);
            return;
        }
        var seta = e.target.closest && e.target.closest('.seta');
        if (seta) {
            var pr = produtoDoCard(seta) || {};
            enviar('photo_next', { product_name: pr.product_name || '' });
        }
    }, true);

    /* Categoria aberta pela pessoa (clique em "Velas de oratório", "Kit Lavabo"...) */
    document.addEventListener('toggle', function (e) {
        var d = e.target;
        if (!d || d.tagName !== 'DETAILS' || !d.open || !d.classList.contains('categoria')) return;
        var grade = d.querySelector('[data-categoria]');
        enviar('category_open', { product_category: grade ? grade.getAttribute('data-categoria') : '' });
    }, true);

    if ('IntersectionObserver' in window) {
        var vistas = {};
        var obs = new IntersectionObserver(function (itens) {
            itens.forEach(function (it) {
                var el = it.target;
                if (!it.isIntersecting) return;
                var chave = el.id || el.getAttribute('data-categoria');
                if (vistas[chave]) return;
                vistas[chave] = true;
                if (el.id) enviar('section_view', { section_id: el.id });
                else enviar('category_view', { product_category: chave });
                obs.unobserve(el);
            });
        }, { rootMargin: '-30% 0px -30% 0px', threshold: 0 });

        ['sobre', 'produtos', 'personalizados', 'depoimentos', 'eventos', 'entrega', 'contato'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) obs.observe(el);
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-categoria]'), function (el) {
            obs.observe(el);
        });
    }
})();
