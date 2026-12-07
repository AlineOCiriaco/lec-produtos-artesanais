// Catálogo da LEC Produtos Artesanais.
// preco: número (R$) quando o preço é fixo; null quando é faixa de preço ou sob consulta (aí vale o precoTexto).
// link: quando o link do Mercado Pago chegar, é só colar aqui entre as aspas.

const DESC_ORATORIO = "Feita à mão com pedras naturais e resina, esta peça única é criada com cuidado para acompanhar seus momentos de fé, oração e conexão.";
const DESC_KIT = "Um conjunto elegante para transformar seu lavabo em um espaço acolhedor e perfumado.";
const DESC_INCENSARIO = "Incensário artesanal que une beleza e funcionalidade, perfeito para criar momentos de aconchego e bem-estar.";
const DESC_DECORACAO = "Peça decorativa artesanal em gesso e resina, feita à mão. Pode ser personalizada nas cores e no estilo que combinam com o seu espaço.";
const DESC_VELA_DECORATIVA = "Vela decorativa artesanal, feita à mão para decorar e presentear. Modelos e cores sob encomenda.";
const DESC_VELA_AROMATICA = "Vela aromática artesanal, feita à mão, para criar um ambiente acolhedor e perfumado.";
const DESC_LEMBRANCINHA = "Lembrancinha artesanal feita à mão e personalizada para o seu evento: casamento, aniversário, chá de bebê e muito mais.";
const DESC_COSMETICO = "Cosmético artesanal feito à mão, para um momento de autocuidado. Ótima opção de presente.";

const produtos = [
    {
        nome: "Vela de oratório, Nossa Senhora Aparecida",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 100,
        fotos: ["img/vela2.jpeg", "img/vela1.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Nossa Senhora Aparecida (azul claro)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 100,
        fotos: ["img/vela14.jpeg", "img/vela13.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Nossa Senhora Aparecida (azul e dourado)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 100,
        fotos: ["img/vela16.jpeg", "img/vela15.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Nossa Senhora Aparecida (azul degradê)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 100,
        fotos: ["img/vela17.jpeg", "img/vela18.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Nossa Senhora Aparecida (branca e dourada)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 100,
        fotos: ["img/vela21.jpeg", "img/vela22.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Sagrada Família",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 140,
        fotos: ["img/vela3.jpeg", "img/vela4.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Sagrada Família (tons de terra)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 140,
        fotos: ["img/vela6.jpeg", "img/vela5.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, Sagrada Família (várias cores)",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 140,
        fotos: ["img/vela25.jpeg", "img/vela26.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, São Francisco de Assis",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela10.jpeg", "img/vela9.jpeg"],
        link: ""   // CONFIRMAR o santo com a Elaine
    },
    {
        nome: "Vela de oratório, Jesus Misericordioso",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela8.jpeg", "img/vela7.jpeg"],
        link: ""   // CONFIRMAR o santo com a Elaine
    },
    {
        nome: "Vela de oratório, São Jorge",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela12.jpeg", "img/vela11.jpeg"],
        link: ""   // CONFIRMAR o santo com a Elaine
    },
    {
        nome: "Vela de oratório, São Miguel Arcanjo",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela20.jpeg", "img/vela19.jpeg"],
        link: ""   // CONFIRMAR o santo com a Elaine
    },
    {
        nome: "Vela de oratório, Nossa Senhora de Guadalupe",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela-oratorio-guadalupe-1.jpeg", "img/vela-oratorio-guadalupe-2.jpeg"],
        link: ""   // CONFIRMAR o santo com a Elaine
    },
    {
        nome: "Vela de oratório, Santa Teresinha do Menino Jesus",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela24.jpeg", "img/vela23.jpeg"],
        link: ""
    },
    {
        nome: "Vela de oratório, São Bento",
        categoria: "velas-oratorio",
        descricao: DESC_ORATORIO,
        preco: 120,
        fotos: ["img/vela-oratorio-santo-preto.jpeg"],
        link: ""
    },
    {
        nome: "Kit Lavabo 2 peças (âmbar)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira e difusor em pedras naturais.",
        preco: 150,
        fotos: ["img/kitlavabo3.jpeg", "img/kitlavabo2.jpeg"],
        link: ""
    },
    {
        nome: "Kit Lavabo 2 peças (verde)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira e difusor em pedras naturais.",
        preco: 150,
        fotos: ["img/kitlavabo5.jpeg", "img/kitlavabo6.jpeg"],
        link: ""
    },
    {
        nome: "Kit Lavabo 2 peças (ametista)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira e difusor em pedras naturais.",
        preco: 150,
        fotos: ["img/kitlavabo8.jpeg", "img/kitlavabo9.jpeg"],
        link: ""
    },
    {
        nome: "Kit Lavabo 2 peças (âmbar e bege)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira e difusor em pedras naturais.",
        preco: 150,
        fotos: ["img/kitlavabo14.jpeg", "img/kitlavabo15.jpeg"],
        link: ""
    },
    {
        nome: "Kit Lavabo 3 peças (preto, com prato)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira, difusor e prato em pedras naturais.",
        preco: 170,
        fotos: ["img/kitlavabo11.jpeg", "img/kitlavabo12.jpeg"],
        link: ""   // CONFIRMAR: na lista de preços, 3 peças = saboneteira, difusor e bandeja
    },
    {
        nome: "Kit Lavabo 3 peças (preto, com porta-algodão)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira, difusor e um porta-algodão em pedras naturais.",
        preco: 170,
        fotos: ["img/kitlavabo17.jpeg", "img/kitlavabo18.jpeg"],
        link: ""   // CONFIRMAR: na lista de preços, 3 peças = saboneteira, difusor e bandeja
    },
    {
        nome: "Kit Lavabo 3 peças (dourado, com vaso decorativo)",
        categoria: "kit-lavabo",
        descricao: DESC_KIT + " Saboneteira, difusor e vaso decorativo em pedras naturais.",
        preco: 170,
        fotos: ["img/kitlavabo20.jpeg", "img/kitlavabo21.jpeg"],
        link: ""   // CONFIRMAR: na lista de preços, 3 peças = saboneteira, difusor e bandeja
    },
    {
        nome: "Incensário, lilás com flor de lótus",
        categoria: "incensarios",
        descricao: DESC_INCENSARIO,
        preco: 30,
        fotos: ["img/incensario1.jpeg", "img/incensario2.jpeg"],
        link: ""
    },
    {
        nome: "Incensário, dourado com Buda",
        categoria: "incensarios",
        descricao: DESC_INCENSARIO,
        preco: 30,
        fotos: ["img/incensario3.jpeg", "img/incensario4.jpeg"],
        link: ""
    },
    {
        nome: "Incensário, flor de lótus cobre",
        categoria: "incensarios",
        descricao: DESC_INCENSARIO,
        preco: 30,
        fotos: ["img/incensario5.jpeg", "img/incensario6.jpeg"],
        link: ""
    },
    {
        nome: "Incensário, preto com flor",
        categoria: "incensarios",
        descricao: DESC_INCENSARIO,
        preco: 30,
        fotos: ["img/incensario7.jpeg", "img/incensario8.jpeg"],
        link: ""
    },
    {
        nome: "Vela aromática em lata mandala",
        categoria: "velas-aromaticas",
        descricao: DESC_VELA_AROMATICA,
        preco: null,
        precoTexto: "R$ 20 a R$ 45, conforme o tamanho",
        fotos: ["img/vela-lata-mandala.jpeg"],
        link: ""
    },
    {
        nome: "Vela aromática no vidro, Nossa Senhora",
        categoria: "velas-aromaticas",
        descricao: DESC_VELA_AROMATICA,
        preco: null,
        precoTexto: "R$ 20 a R$ 45, conforme o tamanho",
        fotos: ["img/vela-vidro-nossa-senhora.jpeg"],
        link: ""
    },
    {
        nome: "Vela aromática no vidro com tampa de madeira",
        categoria: "velas-aromaticas",
        descricao: DESC_VELA_AROMATICA,
        preco: null,
        precoTexto: "R$ 20 a R$ 45, conforme o tamanho",
        fotos: ["img/vela-natal-vidro-tampa-madeira.jpeg", "img/vela-natal-vidro-sinos.jpeg"],
        link: ""
    },
    {
        nome: "Vela aromática no copo, com mensagem",
        categoria: "velas-aromaticas",
        descricao: DESC_VELA_AROMATICA,
        preco: null,
        precoTexto: "R$ 20 a R$ 45, conforme o tamanho",
        fotos: ["img/vela-natal-copo-mensagem.jpeg"],
        link: ""
    },
    {
        nome: "Vela aromática Noite Estrelada",
        categoria: "velas-aromaticas",
        descricao: DESC_VELA_AROMATICA,
        preco: null,
        precoTexto: "R$ 20 a R$ 45, conforme o tamanho",
        fotos: ["img/vela-pote-noite-estrelada.jpeg"],
        link: ""
    },
    {
        nome: "Vela de gel, Nossa Senhora Aparecida",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-gel-aparecida-1.jpeg", "img/vela-gel-aparecida-2.jpeg"],
        link: ""
    },
    {
        nome: "Vela de gel, praia",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-gel-praia-1.jpeg", "img/vela-gel-praia-2.jpeg"],
        link: ""
    },
    {
        nome: "Vela de gel, copo de chopp",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-gel-chopp-1.jpeg", "img/vela-gel-chopp-2.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, concha",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-concha-azul.jpeg", "img/vela-decorativa-concha-bege.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, geodo rosa",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-geodo-rosa.jpeg"],
        link: ""
    },
    {
        nome: "Vela margarida lilás no copo",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-margarida-lilas-1.jpeg", "img/vela-margarida-lilas-2.jpeg", "img/vela-margarida-lilas-3.jpeg"],
        link: ""
    },
    {
        nome: "Vela ursinhos na flor de lótus",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-ursinhos-lotus.jpeg", "img/vela-ursinhos-cesta-azul.jpeg"],
        link: ""
    },
    {
        nome: "Vela ursinho",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-ursinho-azul.jpeg", "img/vela-ursinho-bailarina.jpeg"],
        link: ""
    },
    {
        nome: "Vela ursinho na nuvem",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-ursinho-nuvem.jpeg", "img/vela-ursinho-nuvem-copo.jpeg", "img/vela-ursinho-copo-rosa.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, cacto",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-cacto.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, árvore de Natal",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-arvore-natal.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, bola de Natal",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-bola-natal.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, flor de lótus",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-lotus-rosa.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, tulipas",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-decorativa-tulipas-rosa-amarela.jpeg", "img/vela-decorativa-tulipas-roxas.jpeg"],
        link: ""
    },
    {
        nome: "Vela decorativa, flores amarelas no vaso",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/vela-flores-amarelas-vaso.jpeg"],
        link: ""
    },
    {
        nome: "Buquê de velas, girassóis",
        categoria: "velas-decorativas",
        descricao: DESC_VELA_DECORATIVA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/buque-velas-girassol-1.jpeg", "img/buque-velas-girassol-2.jpeg"],
        link: ""
    },
    {
        nome: "Conjunto com bandeja, difusor e vaso com planta",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-difusor-bandeja-planta-1.jpeg", "img/decor-difusor-bandeja-planta-2.jpeg", "img/decor-difusor-bandeja-planta-3.jpeg"],
        link: ""
    },
    {
        nome: "Difusor com bandeja e flor de lótus",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-difusor-bandeja-lotus.jpeg", "img/decor-difusor-cobre-planta.jpeg"],
        link: ""
    },
    {
        nome: "Vaso argola dourado com bandeja",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-vaso-argola-dourado-1.jpeg", "img/decor-vaso-argola-dourado-2.jpeg", "img/decor-vaso-argola-dourado-3.jpeg", "img/decor-vaso-argola-dourado-concha.jpeg"],
        link: ""
    },
    {
        nome: "Vaso argola com porta-velas",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-vaso-argola-dourado-lotus.jpeg", "img/decor-vaso-argola-marmore-lotus.jpeg", "img/decor-vaso-argola-lotus-bege.jpeg", "img/decor-vaso-argola-cobre-vela.jpeg"],
        link: ""
    },
    {
        nome: "Vaso argola branco com bandeja",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-vaso-argola-branco-cobre.jpeg", "img/decor-vaso-argola-branco-preto.jpeg"],
        link: ""
    },
    {
        nome: "Vaso arco com pote",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-vaso-arco-verde-pote.jpeg"],
        link: ""
    },
    {
        nome: "Bandeja preta com porta-velas e escultura",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-bandeja-preta-lotus-pensador-1.jpeg", "img/decor-bandeja-preta-lotus-pensador-2.jpeg", "img/decor-bandeja-preta-pensador-pote.jpeg", "img/decor-bandeja-preta-lotus-pote.jpeg"],
        link: ""
    },
    {
        nome: "Bandeja branca com porta-velas de flor de lótus",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-bandeja-branca-lotus-pote.jpeg", "img/decor-bandeja-branca-lotus-duplo.jpeg"],
        link: ""
    },
    {
        nome: "Bandeja cobre com vaso e pote",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-bandeja-cobre-vaso-pote.jpeg"],
        link: ""
    },
    {
        nome: "Porta-velas de flor de lótus",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-porta-vela-lotus-dourado-1.jpeg", "img/decor-porta-vela-lotus-dourado-2.jpeg", "img/decor-porta-velas-lotus-trio.jpeg"],
        link: ""
    },
    {
        nome: "Bandeja ondas com concha porta-alianças",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-bandeja-ondas-concha-vaso.jpeg", "img/decor-concha-porta-aneis.jpeg"],
        link: ""
    },
    {
        nome: "Bandeja de suculentas",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/decor-bandeja-suculentas.jpeg"],
        link: ""
    },
    {
        nome: "Elefantinho decorativo",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "R$ 15 a R$ 25, conforme o modelo",
        fotos: ["img/decor-elefante-cobre.jpeg", "img/decor-bandeja-rosa-elefante-vela.jpeg"],
        link: ""
    },
    {
        nome: "Papai Noel no trem",
        categoria: "decoracao",
        descricao: DESC_DECORACAO,
        preco: null,
        precoTexto: "R$ 15 a R$ 25, conforme o modelo",
        fotos: ["img/natal-papai-noel-trem-1.jpeg", "img/natal-papai-noel-trem-2.jpeg"],
        link: ""
    },
    {
        nome: "Vela lembrancinha com tag",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "R$ 16 a R$ 20, conforme o modelo",
        fotos: ["img/lembrancinha-vela-tag-azul.jpeg", "img/lembrancinha-vela-encontro-perolas.jpeg"],
        link: ""
    },
    {
        nome: "Vela lembrancinha rosa com flores",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "R$ 16 a R$ 20, conforme o modelo",
        fotos: ["img/lembrancinha-vela-rosa-flores.jpeg", "img/lembrancinha-vela-tag-dourada.jpeg"],
        link: ""
    },
    {
        nome: "Vela lembrancinha, Mãe (noiva)",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "R$ 16 a R$ 20, conforme o modelo",
        fotos: ["img/lembrancinha-vela-mae-noiva.jpeg"],
        link: ""
    },
    {
        nome: "Lembrancinha de flores em cone",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/lembrancinha-flores-cone-kraft.jpeg"],
        link: ""
    },
    {
        nome: "Kit presente em caixa com laço",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/lembrancinha-kit-caixa-laco-1.jpeg", "img/lembrancinha-kit-caixa-laco-2.jpeg"],
        link: ""
    },
    {
        nome: "Kit de 3 velinhas de Natal",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/lembrancinha-kit-3-velas-natal-1.jpeg", "img/lembrancinha-kit-3-velas-natal-2.jpeg"],
        link: ""
    },
    {
        nome: "Vela de Natal na caixinha",
        categoria: "lembrancinhas",
        descricao: DESC_LEMBRANCINHA,
        preco: null,
        precoTexto: "R$ 16 a R$ 20, conforme o modelo",
        fotos: ["img/lembrancinha-vela-natal-caixa.jpeg"],
        link: ""
    },
    {
        nome: "Geleias de banho",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-geleias-banho-quatro.jpeg", "img/cosmetico-geleias-banho-fileira.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Kit presente, pitaya",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-kit-presente-pitaya-1.jpeg", "img/cosmetico-kit-presente-pitaya-2.jpeg", "img/cosmetico-esfoliante-pitaya.jpeg", "img/cosmetico-geleia-banho-pitaya.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Kit presente, lavanda",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-kit-presente-lavanda-1.jpeg", "img/cosmetico-kit-presente-lavanda-2.jpeg", "img/cosmetico-lavanda-esfoliante-geleia.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Kit presente, maracujá",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-kit-presente-maracuja-1.jpeg", "img/cosmetico-kit-presente-maracuja-2.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Kit presente, morango",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-kit-presente-morango-1.jpeg", "img/cosmetico-kit-presente-morango-2.jpeg", "img/cosmetico-geleia-banho-body-splash.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Kit presente, rosa",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/cosmetico-kit-presente-rosa.jpeg", "img/cosmetico-hidratante-geleia-sabonete.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Sabonetes artesanais em caixa",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/sabonete-kit-caixa-laranja.jpeg", "img/sabonete-kit-caixa-flores.jpeg", "img/sabonete-kit-caixa-mel.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Sabonete massageador",
        categoria: "cosmeticos",
        descricao: DESC_COSMETICO,
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/sabonete-massageador-melancia.jpeg", "img/sabonete-verde-redondo.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Buquê aromatizante, rosas",
        categoria: "aromatizantes",
        descricao: "Buquê aromatizante artesanal, feito à mão. Perfuma e decora o ambiente, e também é um ótimo presente.",
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/buque-rosa-1.jpeg"],
        link: ""   // FALTA o preço
    },
    {
        nome: "Buquê aromatizante, flores laranja",
        categoria: "aromatizantes",
        descricao: "Buquê aromatizante artesanal, feito à mão. Perfuma e decora o ambiente, e também é um ótimo presente.",
        preco: null,
        precoTexto: "Sob consulta",
        fotos: ["img/buque-laranja-1.jpeg"],
        link: ""   // FALTA o preço
    }
];

// Identificador estável de cada produto (o carrinho e o servidor usam esse id). Vem do nome, sem acento.
produtos.forEach(function (p) {
    p.id = p.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
        .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
});

// Permite que o servidor (api/) use esta mesma lista de preços. O navegador ignora esta linha.
if (typeof module !== "undefined") { module.exports = produtos; }
