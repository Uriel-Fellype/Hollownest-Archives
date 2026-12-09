// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", () => {
    // ==================== Chaves e configuração de usuários / ADM ====================
    const STORAGE_CONTAS = "hallownest_contas";
    const STORAGE_USUARIO_ATIVO = "hallownest_user";
    const STORAGE_USUARIO_IDENT = "hallownest_user_ident";
    const STORAGE_FAVORITOS = "hallownest_favoritos";
    const STORAGE_DESTINO_PENDENTE = "hallownest_destino_pendente";
    const STORAGE_FEEDBACKS = "hallownest_feedbacks";
    const STORAGE_DISCUSSOES = "hallownest_discussoes";
    const STORAGE_ARTIGOS = "hallownest_artigos_destaque";

    // Identificadores que recebem privilégios de administração
    const ADMINS_AUTORIZADOS = ["admin", "adm", "admin@hallownest.org", "adm@hallownest.org"];

    // Artigos exibidos inicialmente quando não há dados guardados em localStorage
    const ARTIGOS_INICIAIS = [
        {
            id: "receptaculo-vazio",
            rotulo: "Destaque I",
            categoria: "Personagens",
            imagem: "./image/recep_vazio.webp",
            titulo: "O Receptáculo Vazio",
            resumo: "Explore as origens do Cavaleiro e sua jornada pelas profundezas esquecidas de Hallownest.",
            conteudo: "Nascido nas profundezas escuras do Abismo a partir do Vazio moldado pela vontade do Rei Pálido, o Cavaleiro retorna a Hallownest sem voz e sem memória.\n\nAo atravessar ruínas silenciadas e enfrentar antigos guardiões, o pequeno andarilho reúne Alma e relíquias esquecidas para confrontar a origem da Infecção que assola o reino."
        },
        {
            id: "a-infeccao",
            rotulo: "Destaque II",
            categoria: "História",
            imagem: "./image/infeccao.webp",
            titulo: "A Infecção",
            resumo: "Os registros da luz esquecida que consumiu as mentes dos insetos do reino.",
            conteudo: "Antes da chegada do Rei Pálido, a Tribo das Mariposas venerava a Radiância, uma entidade primordial ligada ao reino dos sonhos.\n\nEsquecida pelos habitantes de Hallownest, sua luz retornou em forma de uma névoa alaranjada que invade os sonhos dos insetos, roubando-lhes a razão e transformando-os em cascas hostis."
        }
    ];

    // Catálogo usado pela barra de pesquisa para navegar para seções, abas ou subpáginas
    const CATALOGO_PESQUISA = [
        // Destaques e categorias na página principal
        { titulo: "O Receptáculo Vazio", categoria: "Destaque", resumo: "Explore as origens do Cavaleiro e sua jornada pelas profundezas esquecidas de Hallownest.", aba: "principal", alvo: "#destaque-receptaculo-vazio" },
        { titulo: "A Infecção", categoria: "Destaque", resumo: "Os registros da luz esquecida que consumiu as mentes dos insetos do reino.", aba: "principal", alvo: "#destaque-a-infeccao" },
        { titulo: "Bestiário", categoria: "Categoria", resumo: "Criaturas, guardiões e perigos das ruínas.", pagina: "categoria/bestiario.html" },
        { titulo: "O Cavaleiro", categoria: "Categoria", resumo: "Habilidades, relíquias e ficha do protagonista.", pagina: "categoria/cavaleiro.html" },
        { titulo: "História", categoria: "Categoria", resumo: "Eras de Hallownest, Rei Pálido e Radiância.", pagina: "categoria/historia.html" },
        { titulo: "Amuletos", categoria: "Categoria", resumo: "Relíquias equipáveis e custos de encaixe.", pagina: "categoria/amuletos.html" },
        { titulo: "Mapa", categoria: "Categoria", resumo: "Regiões subterrâneas e cartografia do reino.", pagina: "categoria/mapa.html" },
        { titulo: "Personagens", categoria: "Categoria", resumo: "Figuras marcantes que percorrem Hallownest.", pagina: "categoria/personagens.html" },

        // Bestiário
        { titulo: "Aspid Primitivo", categoria: "Bestiário", resumo: "Criatura voadora que cospe projéteis em trio.", pagina: "categoria/bestiario.html", alvo: "#criatura-aspid" },
        { titulo: "Folly", categoria: "Bestiário", resumo: "Forma corrompida que avança rapidamente em grupos.", pagina: "categoria/bestiario.html", alvo: "#criatura-folly" },
        { titulo: "Rastejador de Cristal", categoria: "Bestiário", resumo: "Habitante das minas que dispara fragmentos cristalinos.", pagina: "categoria/bestiario.html", alvo: "#criatura-cristal" },
        { titulo: "Mosca de Musgo", categoria: "Bestiário", resumo: "Inseto ágil das áreas verdes cobertas por musgo.", pagina: "categoria/bestiario.html", alvo: "#criatura-mosca" },

        // Personagens
        { titulo: "Hornet", categoria: "Personagens", resumo: "Protetora das ruínas empunhando seu aguilhão e seda.", pagina: "categoria/personagens.html", alvo: "#personagem-hornet" },
        { titulo: "Quirrel", categoria: "Personagens", resumo: "Explorador curioso em busca de respostas sobre o reino.", pagina: "categoria/personagens.html", alvo: "#personagem-quirrel" },
        { titulo: "Cloth", categoria: "Personagens", resumo: "Viajante corajosa armada com uma grande clava.", pagina: "categoria/personagens.html", alvo: "#personagem-cloth" },

        // História
        { titulo: "A Era das Tribos Antigas", categoria: "História", resumo: "Mariposas, louva-a-deus e as primeiras civilizações.", pagina: "categoria/historia.html", alvo: "#era-antiga" },
        { titulo: "A Chegada do Rei Pálido", categoria: "História", resumo: "A fundação de Hallownest e a Cidade das Lágrimas.", pagina: "categoria/historia.html", alvo: "#era-rei-palido" },
        { titulo: "O Retorno da Radiância", categoria: "História", resumo: "A disseminação da Infecção pelos sonhos.", pagina: "categoria/historia.html", alvo: "#era-infeccao" },

        // Amuletos
        { titulo: "Bússola Caprichosa", categoria: "Amuletos", resumo: "Exibe a posição atual no mapa (1 encaixe).", pagina: "categoria/amuletos.html", alvo: "#amuleto-bussola" },
        { titulo: "Pedra do Xamã", categoria: "Amuletos", resumo: "Aumenta o poder e o tamanho dos feitiços (3 encaixes).", pagina: "categoria/amuletos.html", alvo: "#amuleto-xama" },
        { titulo: "Corte Rápido", categoria: "Amuletos", resumo: "Acelera a velocidade dos golpes com o Ferrão (3 encaixes).", pagina: "categoria/amuletos.html", alvo: "#amuleto-corte-rapido" },
        { titulo: "Marca do Orgulho", categoria: "Amuletos", resumo: "Aumenta o alcance do Ferrão (3 encaixes).", pagina: "categoria/amuletos.html", alvo: "#amuleto-orgulho" },

        // Mapa
        { titulo: "Dirtmouth", categoria: "Mapa", resumo: "Vila na superfície na entrada de Hallownest.", pagina: "categoria/mapa.html", alvo: "#regiao-dirtmouth" },
        { titulo: "Caminho Verde", categoria: "Mapa", resumo: "Floresta densa e úmida a oeste do reino.", pagina: "categoria/mapa.html", alvo: "#regiao-caminho-verde" },
        { titulo: "Cidade das Lágrimas", categoria: "Mapa", resumo: "Capital chuvosa no coração do reino.", pagina: "categoria/mapa.html", alvo: "#regiao-cidade-lagrimas" },
        { titulo: "Pico de Cristal", categoria: "Mapa", resumo: "Minas cristalinas a nordeste da Encruzilhada.", pagina: "categoria/mapa.html", alvo: "#regiao-pico-cristal" }
    ];

    // Retorna o nome de exibição do utilizador autenticado ou null
    function obterUsuarioLogado() {
        return localStorage.getItem(STORAGE_USUARIO_ATIVO);
    }

    // Verifica se o utilizador atual pertence à lista de administradores ou usa prefixo "adm"
    function usuarioEhAdmin() {
        const nome = (localStorage.getItem(STORAGE_USUARIO_ATIVO) || "").toLowerCase();
        const ident = (localStorage.getItem(STORAGE_USUARIO_IDENT) || "").toLowerCase();
        if (!nome && !ident) return false;

        if (ADMINS_AUTORIZADOS.includes(nome) || ADMINS_AUTORIZADOS.includes(ident)) {
            return true;
        }
        return nome.startsWith("adm") || ident.startsWith("adm");
    }

    // ==================== Navegação entre abas ====================
    const tabLinks = document.querySelectorAll(".sub_nav a[data-tab]");
    const tabPanels = document.querySelectorAll("[data-tab-panel]");

    // Ativa o link correspondente à aba e oculta os demais painéis com d-none
    function ativarAba(nomeAba) {
        tabLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.tab === nomeAba);
        });

        tabPanels.forEach((panel) => {
            panel.classList.toggle("d-none", panel.dataset.tabPanel !== nomeAba);
        });
    }

    tabLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const aba = link.dataset.tab;
            if (aba) {
                ativarAba(aba);
            }
        });
    });

    // ==================== Rotas de categorias ====================
    const rotasCategorias = {
        cavaleiro: "./categoria/cavaleiro.html",
        historia: "./categoria/historia.html",
        mapa: "./categoria/mapa.html",
        amuletos: "./categoria/amuletos.html",
        bestiario: "./categoria/bestiario.html",
        personagens: "./categoria/personagens.html"
    };

    // Liga o clique de cada botão de categoria à respetiva página HTML
    Object.entries(rotasCategorias).forEach(([idBotao, destinoHtml]) => {
        const botao = document.getElementById(idBotao);
        if (botao) {
            botao.addEventListener("click", () => {
                window.location.href = destinoHtml;
            });
        }
    });

    // ==================== Sistema de favoritos (multi-página) ====================
    const favoritesGridEl = document.getElementById("favoritesGrid");
    const favoritesCountEl = document.getElementById("favoritesCount");
    const favToggleButtons = document.querySelectorAll(".fav-toggle-btn");

    // Lê e escreve a lista de favoritos no localStorage
    function obterFavoritos() {
        const salvo = localStorage.getItem(STORAGE_FAVORITOS);
        return salvo ? JSON.parse(salvo) : [];
    }

    function salvarFavoritos(lista) {
        localStorage.setItem(STORAGE_FAVORITOS, JSON.stringify(lista));
    }

    function formatarContadorDoisDigitos(total) {
        return String(total).padStart(2, "0");
    }

    // Identifica se a página atual está dentro da subpasta /categoria/
    function estaEmSubpastaCategoria() {
        return window.location.pathname.includes("/categoria/");
    }

    // Devolve o caminho da página atual a partir da raiz do projeto
    function obterPaginaAtualRelativa() {
        const caminho = window.location.pathname;
        if (caminho.includes("/categoria/")) {
            const arquivo = caminho.split("/categoria/").pop();
            return `categoria/${arquivo}`;
        }
        return "index.html";
    }

    // Ajusta caminhos conforme a página esteja na raiz ou em /categoria/
    function resolverCaminhoParaContextoAtual(caminhoRaiz) {
        if (!caminhoRaiz || caminhoRaiz.startsWith("#") || caminhoRaiz.startsWith("http")) {
            return caminhoRaiz;
        }
        const limpo = caminhoRaiz.replace(/^\.\//, "");
        return estaEmSubpastaCategoria() ? `../${limpo}` : `./${limpo}`;
    }

    // Padroniza o caminho de imagem para ser armazenado de forma consistente em relação à raiz
    function normalizarCaminhoImagemParaRaiz(caminhoImg) {
        const limpo = (caminhoImg || "").trim();
        if (!limpo) return "";
        if (limpo.startsWith("http") || limpo.startsWith("data:")) {
            return limpo;
        }
        if (limpo.startsWith("../")) {
            return `./${limpo.slice(3)}`;
        }
        if (limpo.startsWith("./")) {
            return limpo;
        }
        return `./${limpo}`;
    }

    // Obtém a imagem associada ao botão por data-fav-image ou por uma <img> próxima
    function resolverImagemFavorito(btn) {
        const imagemExplicita = normalizarCaminhoImagemParaRaiz(btn.dataset.favImage || "");
        if (imagemExplicita) {
            return imagemExplicita;
        }

        const seletorAlvo = btn.dataset.favTarget;
        const elementoAlvo = seletorAlvo ? document.querySelector(seletorAlvo) : null;
        const conteiner =
            elementoAlvo ||
            btn.closest("article, .feature-card, .charm-card, .ability-card, .region-card, .map-overview, .knight-overview, .col-6, .col-12");

        const imgEl = conteiner ? conteiner.querySelector("img") : null;
        if (!imgEl) return "";

        return normalizarCaminhoImagemParaRaiz(imgEl.getAttribute("src") || "");
    }

    // Sincroniza o estado visual ("Favoritado" / "Favoritar") de todos os botões da página
    function atualizarBotoesFavorito() {
        const favoritos = obterFavoritos();
        const idsSalvos = new Set(favoritos.map((item) => item.id));

        favToggleButtons.forEach((btn) => {
            const estaSalvo = idsSalvos.has(btn.dataset.favId);
            btn.classList.toggle("is-favorited", estaSalvo);
            btn.innerHTML = estaSalvo
                ? `<span>♥</span> Favoritado`
                : `<span>♡</span> Favoritar`;
        });
    }

    // Seleciona a aba necessária e faz scroll suave até ao elemento alvo
    function focalizarElementoAlvo(seletor, aba) {
        if (aba && document.querySelector(`[data-tab-panel="${aba}"]`)) {
            ativarAba(aba);
        }

        if (!seletor) return;

        requestAnimationFrame(() => {
            const elemento = document.querySelector(seletor);
            if (elemento) {
                elemento.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        });
    }

    // Executa rolagem/aba pendente após mudar de página
    function verificarNavegacaoPendente() {
        const bruto = localStorage.getItem(STORAGE_DESTINO_PENDENTE);
        if (!bruto) return;

        localStorage.removeItem(STORAGE_DESTINO_PENDENTE);

        try {
            const destino = JSON.parse(bruto);
            setTimeout(() => {
                focalizarElementoAlvo(destino.alvo, destino.aba);
            }, 120);
        } catch {
            // Ignora registro inválido
        }
    }

    // Navega para o item favoritado na mesma página ou redireciona guardando o destino pendente
    function navegarParaItemFavoritado(item) {
        const paginaAtual = obterPaginaAtualRelativa();
        const paginaDestino = (item.pagina || "index.html").replace(/^\.\//, "");
        const alvoSeletor = item.alvo || (item.url && item.url.startsWith("#") ? item.url : "");

        if (paginaAtual === paginaDestino) {
            focalizarElementoAlvo(alvoSeletor, item.aba || "principal");
            return;
        }

        localStorage.setItem(
            STORAGE_DESTINO_PENDENTE,
            JSON.stringify({
                alvo: alvoSeletor,
                aba: item.aba || "principal"
            })
        );

        const urlFinal = resolverCaminhoParaContextoAtual(paginaDestino);
        window.location.href = alvoSeletor ? `${urlFinal}${alvoSeletor}` : urlFinal;
    }

    // Renderiza o contador e os cartões na aba Favoritos
    function renderizarFavoritos() {
        const favoritos = obterFavoritos();

        if (favoritesCountEl) {
            favoritesCountEl.textContent = formatarContadorDoisDigitos(favoritos.length);
        }

        if (!favoritesGridEl) return;
        favoritesGridEl.innerHTML = "";

        if (favoritos.length === 0) {
            favoritesGridEl.innerHTML = `
                <div class="col-12">
                    <p class="favorites-empty">Nenhum registro favoritado no momento. Use o botão "Favoritar" nos artigos, categorias ou criaturas.</p>
                </div>
            `;
            return;
        }

        favoritos.forEach((item) => {
            const col = document.createElement("div");
            col.className = "col-12 col-md-6 col-lg-4";

            const hrefVisual = resolverCaminhoParaContextoAtual(item.pagina || "index.html") + (item.alvo || "");
            const caminhoImagem = item.imagem ? resolverCaminhoParaContextoAtual(item.imagem) : "";
            const mediaHtml = caminhoImagem
                ? `
                    <div class="favorite-card__media">
                        <img src="${caminhoImagem}" alt="${item.titulo}" loading="lazy">
                    </div>
                `
                : "";

            col.innerHTML = `
                <article class="favorite-card h-100">
                    <div>
                        <div class="favorite-card__top">
                            <span class="favorite-card__category">${item.categoria}</span>
                            <button type="button" class="fav-toggle-btn is-favorited" data-remove-fav-id="${item.id}" title="Remover dos favoritos">
                                <span>♥</span> Salvo
                            </button>
                        </div>
                        ${mediaHtml}
                        <h3 class="favorite-card__title">${item.titulo}</h3>
                        <p class="favorite-card__summary">${item.resumo}</p>
                    </div>
                    <div class="favorite-card__footer">
                        <a href="${hrefVisual}" class="favorite-card__open">Abrir Arquivo <span>→</span></a>
                        <span class="favorite-card__diamond" aria-hidden="true">◇</span>
                    </div>
                </article>
            `;

            const linkAbrir = col.querySelector(".favorite-card__open");
            if (linkAbrir) {
                linkAbrir.addEventListener("click", (event) => {
                    event.preventDefault();
                    navegarParaItemFavoritado(item);
                });
            }

            const btnRemover = col.querySelector("[data-remove-fav-id]");
            if (btnRemover) {
                btnRemover.addEventListener("click", () => {
                    alternarFavorito({ id: item.id });
                    atualizarInterfaceArtigos();
                });
            }

            favoritesGridEl.appendChild(col);
        });
    }

    // Adiciona ou remove um item da lista de favoritos e atualiza a interface
    function alternarFavorito(dadosItem) {
        const favoritos = obterFavoritos();
        const indiceExistente = favoritos.findIndex((item) => item.id === dadosItem.id);

        if (indiceExistente >= 0) {
            favoritos.splice(indiceExistente, 1);
        } else {
            const paginaDetectada = dadosItem.pagina
                ? dadosItem.pagina.replace(/^\.\//, "")
                : obterPaginaAtualRelativa();

            favoritos.push({
                id: dadosItem.id,
                titulo: dadosItem.titulo || "Artigo sem título",
                categoria: dadosItem.categoria || "Arquivo",
                resumo: dadosItem.resumo || "Registro preservado do acervo de Hallownest.",
                imagem: normalizarCaminhoImagemParaRaiz(dadosItem.imagem || ""),
                pagina: paginaDetectada,
                aba: dadosItem.aba || "principal",
                alvo: dadosItem.alvo || "",
                url: dadosItem.url || ""
            });
        }

        salvarFavoritos(favoritos);
        atualizarBotoesFavorito();
        renderizarFavoritos();
    }

    favToggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            alternarFavorito({
                id: btn.dataset.favId,
                titulo: btn.dataset.favTitle,
                categoria: btn.dataset.favCategory,
                resumo: btn.dataset.favSummary,
                imagem: resolverImagemFavorito(btn),
                pagina: btn.dataset.favPage,
                aba: btn.dataset.favTab,
                alvo: btn.dataset.favTarget,
                url: btn.dataset.favUrl
            });
        });
    });

    // ==================== Artigos em Destaque (Leitura + Curadoria ADM) ====================
    const destaqueGridEl = document.getElementById("destaque");
    const newArticleBtn = document.getElementById("newArticleBtn");
    const articleReadModalEl = document.getElementById("articleReadModal");
    const articleEditorModalEl = document.getElementById("articleEditorModal");
    const articleEditorForm = document.getElementById("articleEditorForm");
    const articleEditorFeedback = document.getElementById("articleEditorFeedback");

    // Recupera os artigos do localStorage ou inicializa com ARTIGOS_INICIAIS
    function obterArtigosDestaque() {
        const salvo = localStorage.getItem(STORAGE_ARTIGOS);
        if (salvo) {
            try {
                const parsed = JSON.parse(salvo);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed.map((item) => {
                        if (item.id === "receptaculo-vazio" && !item.imagem) {
                            return { ...item, imagem: "./image/recep_vazio.webp" };
                        }
                        if (item.id === "a-infeccao" && !item.imagem) {
                            return { ...item, imagem: "./image/infeccao.webp" };
                        }
                        return item;
                    });
                }
            } catch {
                // Restaura padrão caso o JSON esteja inválido
            }
        }
        localStorage.setItem(STORAGE_ARTIGOS, JSON.stringify(ARTIGOS_INICIAIS));
        return [...ARTIGOS_INICIAIS];
    }

    function salvarArtigosDestaque(lista) {
        localStorage.setItem(STORAGE_ARTIGOS, JSON.stringify(lista));
    }

    // Preenche e exibe o modal de leitura completa do artigo
    function abrirModalLeituraArtigo(artigo) {
        if (!articleReadModalEl || typeof bootstrap === "undefined") return;

        document.getElementById("articleReadBadge").textContent = `${artigo.rotulo} • ${artigo.categoria}`;
        document.getElementById("articleReadTitle").textContent = artigo.titulo;

        const mediaBoxEl = document.getElementById("articleReadMedia");
        const mediaImgEl = document.getElementById("articleReadImage");
        if (mediaBoxEl && mediaImgEl) {
            if (artigo.imagem) {
                mediaImgEl.src = resolverCaminhoParaContextoAtual(artigo.imagem);
                mediaImgEl.alt = artigo.titulo;
                mediaBoxEl.classList.remove("d-none");
            } else {
                mediaImgEl.src = "";
                mediaImgEl.alt = "";
                mediaBoxEl.classList.add("d-none");
            }
        }

        const bodyEl = document.getElementById("articleReadBody");
        bodyEl.innerHTML = "";
        artigo.conteudo.split(/\n+/).forEach((paragrafo) => {
            const p = document.createElement("p");
            p.textContent = paragrafo;
            bodyEl.appendChild(p);
        });

        bootstrap.Modal.getOrCreateInstance(articleReadModalEl).show();
    }

    // Abre o modal de criação ou edição de artigo para contas administrativas
    function abrirModalEditorArtigo(artigo = null) {
        if (!usuarioEhAdmin() || !articleEditorModalEl || typeof bootstrap === "undefined") return;

        if (articleEditorFeedback) {
            articleEditorFeedback.textContent = "";
        }

        const headingEl = document.getElementById("articleEditorHeading");
        const submitBtn = document.getElementById("articleEditorSubmitBtn");
        const idInput = document.getElementById("articleEditId");
        const tagInput = document.getElementById("articleTagInput");
        const catInput = document.getElementById("articleCategoryInput");
        const imageInput = document.getElementById("articleImageInput");
        const titleInput = document.getElementById("articleTitleInput");
        const summaryInput = document.getElementById("articleSummaryInput");
        const contentInput = document.getElementById("articleContentInput");

        if (artigo) {
            headingEl.textContent = "Editar Artigo";
            submitBtn.textContent = "Salvar Alterações";
            idInput.value = artigo.id;
            tagInput.value = artigo.rotulo;
            catInput.value = artigo.categoria;
            if (imageInput) imageInput.value = artigo.imagem || "";
            titleInput.value = artigo.titulo;
            summaryInput.value = artigo.resumo;
            contentInput.value = artigo.conteudo;
        } else {
            const totalAtual = obterArtigosDestaque().length + 1;
            headingEl.textContent = "Novo Artigo";
            submitBtn.textContent = "Publicar Artigo";
            idInput.value = "";
            tagInput.value = `Destaque ${totalAtual}`;
            catInput.value = "";
            if (imageInput) imageInput.value = "";
            titleInput.value = "";
            summaryInput.value = "";
            contentInput.value = "";
        }

        bootstrap.Modal.getOrCreateInstance(articleEditorModalEl).show();
    }

    // Remove um artigo do localStorage quando executado por um administrador
    function excluirArtigoDestaque(artigoId) {
        if (!usuarioEhAdmin()) return;
        const lista = obterArtigosDestaque().filter((item) => item.id !== artigoId);
        salvarArtigosDestaque(lista);
        atualizarInterfaceArtigos();
    }

    // Renderiza os cartões de destaque e exibe ferramentas de ADM quando aplicável
    function atualizarInterfaceArtigos() {
        const isAdm = usuarioEhAdmin();

        if (newArticleBtn) {
            newArticleBtn.classList.toggle("d-none", !isAdm);
        }

        if (!destaqueGridEl) return;
        const artigos = obterArtigosDestaque();
        const favoritosIds = new Set(obterFavoritos().map((f) => f.id));

        destaqueGridEl.innerHTML = "";

        artigos.forEach((artigo, indice) => {
            const col = document.createElement("div");
            if (indice === 0) {
                col.className = "col-12 col-lg-6";
            } else if (indice === 1) {
                col.className = "col-12 col-lg-6";
            } else {
                col.className = "col-12 col-md-6";
            }

            const isFav = favoritosIds.has(artigo.id);
            const isLoreStyle = indice % 2 === 1;
            const imagemArtigo = artigo.imagem ? resolverCaminhoParaContextoAtual(artigo.imagem) : "";

            col.innerHTML = `
                <article id="destaque-${artigo.id}" class="feature-card${isLoreStyle ? " feature-card--lore" : ""} h-100">
                    ${isLoreStyle ? `<span class="feature-card__number" aria-hidden="true">${indice + 1}</span>` : `<div class="feature-card__shade"></div>`}
                    ${
                        imagemArtigo
                            ? `<div class="feature-card__media"><img src="${imagemArtigo}" alt="${artigo.titulo}" loading="lazy"></div>`
                            : ""
                    }
                    <div class="feature-card__content">
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                            <small>${artigo.rotulo}</small>
                            <button
                                type="button"
                                class="fav-toggle-btn${isFav ? " is-favorited" : ""}"
                                data-fav-id="${artigo.id}"
                            >
                                <span>${isFav ? "♥" : "♡"}</span> ${isFav ? "Favoritado" : "Favoritar"}
                            </button>
                        </div>
                        <h3>${artigo.titulo}</h3>
                        <p>${artigo.resumo}</p>

                        <div class="feature-card__actions">
                            <button type="button" class="feature-read-btn">Ler artigo <span>→</span></button>
                            ${
                                isAdm
                                    ? `<div class="feature-card__admin-tools">
                                           <button type="button" class="article-card-tool-btn js-edit-article">Editar</button>
                                           <button type="button" class="article-card-tool-btn article-card-tool-btn--danger js-delete-article">Excluir</button>
                                       </div>`
                                    : ""
                            }
                        </div>
                    </div>
                </article>
            `;

            col.querySelector(".feature-read-btn").addEventListener("click", () => {
                abrirModalLeituraArtigo(artigo);
            });

            col.querySelector(".fav-toggle-btn").addEventListener("click", () => {
                alternarFavorito({
                    id: artigo.id,
                    titulo: artigo.titulo,
                    categoria: artigo.categoria,
                    resumo: artigo.resumo,
                    imagem: artigo.imagem || "",
                    pagina: "index.html",
                    aba: "principal",
                    alvo: `#destaque-${artigo.id}`
                });
                atualizarInterfaceArtigos();
            });

            if (isAdm) {
                col.querySelector(".js-edit-article")?.addEventListener("click", () => {
                    abrirModalEditorArtigo(artigo);
                });
                col.querySelector(".js-delete-article")?.addEventListener("click", () => {
                    excluirArtigoDestaque(artigo.id);
                });
            }

            destaqueGridEl.appendChild(col);
        });
    }

    if (newArticleBtn) {
        newArticleBtn.addEventListener("click", () => abrirModalEditorArtigo(null));
    }

    // Guarda alterações ou cria um novo artigo ao submeter o formulário
    if (articleEditorForm) {
        articleEditorForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!usuarioEhAdmin()) {
                if (articleEditorFeedback) {
                    articleEditorFeedback.textContent = "Apenas administradores podem publicar ou editar artigos.";
                }
                return;
            }

            const editId = document.getElementById("articleEditId").value.trim();
            const rotulo = document.getElementById("articleTagInput").value.trim();
            const categoria = document.getElementById("articleCategoryInput").value.trim();
            const imageInput = document.getElementById("articleImageInput");
            const imagem = imageInput ? normalizarCaminhoImagemParaRaiz(imageInput.value) : "";
            const titulo = document.getElementById("articleTitleInput").value.trim();
            const resumo = document.getElementById("articleSummaryInput").value.trim();
            const conteudo = document.getElementById("articleContentInput").value.trim();

            if (!rotulo || !categoria || !titulo || !resumo || !conteudo) {
                if (articleEditorFeedback) {
                    articleEditorFeedback.textContent = "Preencha todos os campos do artigo.";
                }
                return;
            }

            const lista = obterArtigosDestaque();

            if (editId) {
                const idx = lista.findIndex((item) => item.id === editId);
                if (idx >= 0) {
                    lista[idx] = { ...lista[idx], rotulo, categoria, imagem, titulo, resumo, conteudo };
                }
            } else {
                lista.push({
                    id: `artigo-${Date.now()}`,
                    rotulo,
                    categoria,
                    imagem,
                    titulo,
                    resumo,
                    conteudo
                });
            }

            salvarArtigosDestaque(lista);
            atualizarInterfaceArtigos();

            const modalInst = bootstrap.Modal.getInstance(articleEditorModalEl);
            if (modalInst) {
                modalInst.hide();
            }
            articleEditorForm.reset();
        });
    }

    // ==================== Sistema de discussões e comentários ====================
    const discussionsListEl = document.getElementById("discussionsList");
    const newDiscussionForm = document.getElementById("newDiscussionForm");
    const discussionAuthNotice = document.getElementById("discussionAuthNotice");
    const threadBoxEl = document.getElementById("discussionThreadBox");
    const closeThreadBtn = document.getElementById("closeThreadBtn");
    const commentForm = document.getElementById("commentForm");
    const commentAuthNotice = document.getElementById("commentAuthNotice");

    let topicoSelecionadoId = null;

    // Ativa ou desativa campos de publicação/comentário conforme o estado de login
    function atualizarAvisosAuth() {
        const usuario = obterUsuarioLogado();

        if (newDiscussionForm && discussionAuthNotice) {
            const titleInput = document.getElementById("discussionTitle");
            const bodyInput = document.getElementById("discussionBody");
            const btnPublicar = newDiscussionForm.querySelector("button[type='submit']");

            if (usuario) {
                discussionAuthNotice.textContent = `Publicando como ${usuario}.`;
                if (titleInput) titleInput.disabled = false;
                if (bodyInput) bodyInput.disabled = false;
                if (btnPublicar) btnPublicar.disabled = false;
            } else {
                discussionAuthNotice.textContent = "Você precisa estar logado para criar um post.";
                if (titleInput) titleInput.disabled = true;
                if (bodyInput) bodyInput.disabled = true;
                if (btnPublicar) btnPublicar.disabled = true;
            }
        }

        if (commentForm && commentAuthNotice) {
            const inputTexto = document.getElementById("commentText");
            const btnComentar = commentForm.querySelector("button[type='submit']");

            if (usuario) {
                commentAuthNotice.textContent = `Comentando como ${usuario}.`;
                if (inputTexto) inputTexto.disabled = false;
                if (btnComentar) btnComentar.disabled = false;
            } else {
                commentAuthNotice.textContent = "Você precisa estar logado para comentar.";
                if (inputTexto) inputTexto.disabled = true;
                if (btnComentar) btnComentar.disabled = true;
            }
        }
    }

    function obterTopicos() {
        const salvo = localStorage.getItem(STORAGE_DISCUSSOES);
        return salvo ? JSON.parse(salvo) : [];
    }

    function salvarTopicos(topicos) {
        localStorage.setItem(STORAGE_DISCUSSOES, JSON.stringify(topicos));
    }

    function formatarRespostas(quantidade) {
        return `${quantidade} ${quantidade === 1 ? "resposta" : "respostas"}`;
    }

    // Renderiza a lista de posts de discussão
    function renderizarTopicos() {
        if (!discussionsListEl) return;
        const topicos = obterTopicos();
        discussionsListEl.innerHTML = "";

        if (topicos.length === 0) {
            discussionsListEl.innerHTML = `<p class="discussion-empty">Nenhuma discussão publicada ainda. Crie o primeiro tópico acima.</p>`;
            return;
        }

        topicos.forEach((topico) => {
            const item = document.createElement("button");
            item.type = "button";
            item.className = `discussion-item${topico.id === topicoSelecionadoId ? " is-selected" : ""}`;
            item.dataset.topicId = topico.id;

            item.innerHTML = `
                <span class="discussion-item__diamond" aria-hidden="true">◇</span>
                <div class="discussion-item__main">
                    <h3>${topico.titulo}</h3>
                    <p>Iniciado por ${topico.autor}</p>
                </div>
                <span class="discussion-item__replies">${formatarRespostas(topico.comentarios.length)}</span>
            `;

            item.addEventListener("click", () => {
                abrirTopico(topico.id);
            });

            discussionsListEl.appendChild(item);
        });
    }

    // Exibe o conteúdo completo e os comentários de um post selecionado
    function abrirTopico(topicId) {
        const topicos = obterTopicos();
        const topico = topicos.find((t) => t.id === topicId);
        if (!topico || !threadBoxEl) return;

        topicoSelecionadoId = topicId;
        renderizarTopicos();

        document.getElementById("threadMeta").textContent = `Iniciado por ${topico.autor}`;
        document.getElementById("threadTitle").textContent = topico.titulo;
        document.getElementById("threadBody").textContent = topico.mensagem;

        const commentsListEl = document.getElementById("threadCommentsList");
        commentsListEl.innerHTML = "";

        if (topico.comentarios.length === 0) {
            commentsListEl.innerHTML = `<p class="discussion-comment__text py-3">Ainda não há comentários neste tópico.</p>`;
        } else {
            topico.comentarios.forEach((comentario) => {
                const div = document.createElement("div");
                div.className = "discussion-comment";
                div.innerHTML = `
                    <div class="discussion-comment__author">${comentario.autor}</div>
                    <p class="discussion-comment__text">${comentario.texto}</p>
                `;
                commentsListEl.appendChild(div);
            });
        }

        atualizarAvisosAuth();
        threadBoxEl.classList.remove("d-none");
        threadBoxEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // Cria um novo post no topo da lista
    if (newDiscussionForm) {
        newDiscussionForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const usuarioLogado = obterUsuarioLogado();
            if (!usuarioLogado) {
                atualizarAvisosAuth();
                return;
            }

            const titleInput = document.getElementById("discussionTitle");
            const bodyInput = document.getElementById("discussionBody");

            const titulo = titleInput.value.trim();
            const mensagem = bodyInput.value.trim();
            if (!titulo || !mensagem) return;

            const novoTopico = {
                id: `topico-${Date.now()}`,
                titulo,
                autor: usuarioLogado,
                mensagem,
                comentarios: []
            };

            const topicos = obterTopicos();
            topicos.unshift(novoTopico);
            salvarTopicos(topicos);

            newDiscussionForm.reset();
            abrirTopico(novoTopico.id);
        });
    }

    // Adiciona um comentário ao post atualmente aberto
    if (commentForm) {
        commentForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!topicoSelecionadoId) return;

            const usuarioLogado = obterUsuarioLogado();
            if (!usuarioLogado) {
                atualizarAvisosAuth();
                return;
            }

            const textInput = document.getElementById("commentText");
            const texto = textInput.value.trim();
            if (!texto) return;

            const topicos = obterTopicos();
            const topico = topicos.find((t) => t.id === topicoSelecionadoId);
            if (!topico) return;

            topico.comentarios.push({
                autor: usuarioLogado,
                texto
            });

            salvarTopicos(topicos);
            textInput.value = "";
            abrirTopico(topico.id);
        });
    }

    if (closeThreadBtn && threadBoxEl) {
        closeThreadBtn.addEventListener("click", () => {
            topicoSelecionadoId = null;
            threadBoxEl.classList.add("d-none");
            renderizarTopicos();
        });
    }

    // ==================== Sistema de login ====================
    const loginForm = document.getElementById("loginForm");
    const loginFeedback = document.getElementById("loginFeedback");
    const loginBtn = document.querySelector(".login-btn");
    const modalElement = document.getElementById("loginModal");

    function obterContas() {
        const dados = localStorage.getItem(STORAGE_CONTAS);
        return dados ? JSON.parse(dados) : {};
    }

    function salvarContas(contas) {
        localStorage.setItem(STORAGE_CONTAS, JSON.stringify(contas));
    }

    // Atualiza o botão superior entre abrir modal de login e sair da conta
    function atualizarEstadoBotao() {
        const usuarioAtivo = obterUsuarioLogado();
        if (!loginBtn) return;

        if (usuarioAtivo) {
            loginBtn.innerHTML = `<span>✦</span> ${usuarioAtivo} (Sair)`;
            loginBtn.removeAttribute("data-bs-toggle");
            loginBtn.removeAttribute("data-bs-target");
        } else {
            loginBtn.innerHTML = `<span>✦</span> Login`;
            loginBtn.setAttribute("data-bs-toggle", "modal");
            loginBtn.setAttribute("data-bs-target", "#loginModal");
        }
    }

    // Termina a sessão quando o botão está no modo "(Sair)"
    if (loginBtn) {
        loginBtn.addEventListener("click", (event) => {
            const usuarioAtivo = obterUsuarioLogado();
            if (usuarioAtivo) {
                event.preventDefault();
                localStorage.removeItem(STORAGE_USUARIO_ATIVO);
                localStorage.removeItem(STORAGE_USUARIO_IDENT);
                atualizarEstadoBotao();
                atualizarAvisosAuth();
                atualizarInterfaceArtigos();
                if (loginFeedback) {
                    loginFeedback.textContent = "Você saiu da conta.";
                }
            }
        });
    }

    // Autentica uma conta existente ou cria uma nova no localStorage
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const entradaUsuario = document.getElementById("loginUser").value.trim();
            const senha = document.getElementById("loginPassword").value;

            if (!entradaUsuario || !senha) {
                if (loginFeedback) {
                    loginFeedback.textContent = "Preencha usuário/e-mail e senha para continuar.";
                }
                return;
            }

            const identificador = entradaUsuario.toLowerCase();
            const nomeExibicao = entradaUsuario.includes("@")
                ? entradaUsuario.split("@")[0]
                : entradaUsuario;

            const contas = obterContas();

            if (Object.prototype.hasOwnProperty.call(contas, identificador)) {
                if (contas[identificador].senha !== senha) {
                    if (loginFeedback) {
                        loginFeedback.textContent = "Senha incorreta para esta conta.";
                    }
                    return;
                }

                localStorage.setItem(STORAGE_USUARIO_ATIVO, contas[identificador].nomeExibicao);
                localStorage.setItem(STORAGE_USUARIO_IDENT, identificador);
                atualizarEstadoBotao();
                atualizarAvisosAuth();
                atualizarInterfaceArtigos();

                if (loginFeedback) {
                    loginFeedback.textContent = `Bem-vindo de volta, ${contas[identificador].nomeExibicao}.`;
                }
            } else {
                contas[identificador] = {
                    nomeExibicao: nomeExibicao,
                    senha: senha,
                    criadoEm: new Date().toISOString()
                };
                salvarContas(contas);
                localStorage.setItem(STORAGE_USUARIO_ATIVO, nomeExibicao);
                localStorage.setItem(STORAGE_USUARIO_IDENT, identificador);
                atualizarEstadoBotao();
                atualizarAvisosAuth();
                atualizarInterfaceArtigos();

                if (loginFeedback) {
                    loginFeedback.textContent = `Conta criada para ${nomeExibicao}. Bem-vindo ao acervo!`;
                }
            }

            setTimeout(() => {
                const modalInstance = modalElement && typeof bootstrap !== "undefined"
                    ? bootstrap.Modal.getInstance(modalElement)
                    : null;
                if (modalInstance) {
                    modalInstance.hide();
                }
                loginForm.reset();
            }, 900);
        });
    }

    // ==================== Sistema de Feedback ====================
    const feedbackForm = document.getElementById("feedbackForm");
    const ratingButtons = document.querySelectorAll(".feedback-rating__btn");
    const ratingInput = document.getElementById("feedbackRating");
    const feedbackStatusEl = document.getElementById("feedbackStatus");
    const feedbackHistoryWrapper = document.getElementById("feedbackHistoryWrapper");
    const feedbackHistoryList = document.getElementById("feedbackHistoryList");
    const clearFeedbackHistoryBtn = document.getElementById("clearFeedbackHistoryBtn");

    function obterFeedbacks() {
        const salvo = localStorage.getItem(STORAGE_FEEDBACKS);
        return salvo ? JSON.parse(salvo) : [];
    }

    function salvarFeedbacks(lista) {
        localStorage.setItem(STORAGE_FEEDBACKS, JSON.stringify(lista));
    }

    // Marca visualmente o botão de nota escolhido e guarda no campo oculto
    function selecionarNota(nota) {
        if (ratingInput) {
            ratingInput.value = nota;
        }
        ratingButtons.forEach((btn) => {
            btn.classList.toggle("is-selected", btn.dataset.rating === String(nota));
        });
    }

    ratingButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            selecionarNota(btn.dataset.rating);
            if (feedbackStatusEl && feedbackStatusEl.classList.contains("is-error")) {
                feedbackStatusEl.textContent = "";
                feedbackStatusEl.classList.remove("is-error");
            }
        });
    });

    // Renderiza os feedbacks guardados localmente na sessão
    function renderizarHistoricoFeedback() {
        if (!feedbackHistoryWrapper || !feedbackHistoryList) return;
        const lista = obterFeedbacks();

        if (lista.length === 0) {
            feedbackHistoryWrapper.classList.add("d-none");
            feedbackHistoryList.innerHTML = "";
            return;
        }

        feedbackHistoryWrapper.classList.remove("d-none");
        feedbackHistoryList.innerHTML = "";

        lista.forEach((item) => {
            const div = document.createElement("div");
            div.className = "feedback-history__item";
            div.innerHTML = `
                <div class="feedback-history__meta">
                    <span>${item.assunto} • Nota ${item.nota}/5</span>
                    <span>${item.autor} • ${item.data}</span>
                </div>
                <p class="feedback-history__text">${item.mensagem}</p>
            `;
            feedbackHistoryList.appendChild(div);
        });
    }

    // Valida e guarda um novo relato de feedback
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nota = ratingInput ? ratingInput.value : "";
            const assunto = document.getElementById("feedbackSubject").value;
            const mensagem = document.getElementById("feedbackMessage").value.trim();
            const email = document.getElementById("feedbackEmail").value.trim();

            if (!nota) {
                if (feedbackStatusEl) {
                    feedbackStatusEl.textContent = "Selecione uma nota de 1 a 5 antes de enviar.";
                    feedbackStatusEl.classList.add("is-error");
                }
                return;
            }

            if (!assunto || !mensagem || !email) {
                if (feedbackStatusEl) {
                    feedbackStatusEl.textContent = "Preencha o assunto, a mensagem e o seu e-mail.";
                    feedbackStatusEl.classList.add("is-error");
                }
                return;
            }

            const usuarioLogado = obterUsuarioLogado();
            const autor = usuarioLogado || email;

            const novoRegistro = {
                id: `fb-${Date.now()}`,
                nota,
                assunto,
                mensagem,
                email,
                autor,
                data: new Date().toLocaleDateString("pt-BR")
            };

            const lista = obterFeedbacks();
            lista.unshift(novoRegistro);
            salvarFeedbacks(lista);

            feedbackForm.reset();
            selecionarNota("");

            if (feedbackStatusEl) {
                feedbackStatusEl.classList.remove("is-error");
                feedbackStatusEl.textContent = "Relato enviado aos arquivos com sucesso. Obrigado pela contribuição!";
            }

            renderizarHistoricoFeedback();
        });
    }

    if (clearFeedbackHistoryBtn) {
        clearFeedbackHistoryBtn.addEventListener("click", () => {
            localStorage.removeItem(STORAGE_FEEDBACKS);
            renderizarHistoricoFeedback();
            if (feedbackStatusEl) {
                feedbackStatusEl.textContent = "";
            }
        });
    }

    // ==================== Barra de pesquisa funcional ====================
    const searchInput = document.getElementById("searchInput");
    const searchSubmitBtn = document.getElementById("searchSubmitBtn");
    const searchResultsEl = document.getElementById("searchResults");

    // Normaliza texto para comparação sem diferenciar maiúsculas ou acentos
    function normalizarTexto(texto) {
        return (texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Encaminha para outra página ou rola até o elemento na página atual
    function navegarParaResultado(item) {
        if (searchResultsEl) {
            searchResultsEl.classList.add("d-none");
        }

        if (item.pagina) {
            const paginaLimpa = item.pagina.replace(/^\.\//, "");
            if (item.alvo) {
                localStorage.setItem(
                    STORAGE_DESTINO_PENDENTE,
                    JSON.stringify({
                        alvo: item.alvo,
                        aba: item.aba || "principal"
                    })
                );
            }
            const urlFinal = resolverCaminhoParaContextoAtual(paginaLimpa);
            window.location.href = item.alvo ? `${urlFinal}${item.alvo}` : urlFinal;
            return;
        }

        if (item.aba) {
            ativarAba(item.aba);
        }

        if (item.alvo) {
            const elemento = document.querySelector(item.alvo);
            if (elemento) {
                elemento.scrollIntoView({ behavior: "smooth", block: "center" });
                elemento.style.outline = "1px solid var(--aqua)";
                setTimeout(() => {
                    elemento.style.outline = "";
                }, 1600);
            }
        }
    }

    // Filtra o catálogo conforme o termo digitado e opcionalmente abre o primeiro resultado
    function executarPesquisa(abrirPrimeiro = false) {
        if (!searchInput || !searchResultsEl) return;

        const termo = normalizarTexto(searchInput.value);

        if (!termo) {
            searchResultsEl.classList.add("d-none");
            searchResultsEl.innerHTML = "";
            return;
        }

        const resultados = CATALOGO_PESQUISA.filter((item) => {
            const base = `${item.titulo} ${item.categoria} ${item.resumo}`;
            return normalizarTexto(base).includes(termo);
        });

        searchResultsEl.classList.remove("d-none");
        searchResultsEl.innerHTML = "";

        if (resultados.length === 0) {
            const vazio = document.createElement("div");
            vazio.className = "search-results__empty";
            vazio.textContent = `Nenhum registro encontrado para "${searchInput.value.trim()}".`;
            searchResultsEl.appendChild(vazio);
            return;
        }

        if (abrirPrimeiro) {
            navegarParaResultado(resultados[0]);
            return;
        }

        resultados.slice(0, 7).forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "search-result-item";
            btn.innerHTML = `
                <div>
                    <span class="search-result-item__title">${item.titulo}</span>
                    <span class="search-result-item__desc">${item.resumo}</span>
                </div>
                <span class="search-result-item__badge">${item.categoria}</span>
            `;
            btn.addEventListener("click", () => navegarParaResultado(item));
            searchResultsEl.appendChild(btn);
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => executarPesquisa(false));
        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                executarPesquisa(true);
            } else if (event.key === "Escape") {
                searchResultsEl?.classList.add("d-none");
            }
        });
    }

    if (searchSubmitBtn) {
        searchSubmitBtn.addEventListener("click", () => executarPesquisa(true));
    }

    // Fecha os resultados ao clicar fora da barra de pesquisa
    document.addEventListener("click", (event) => {
        if (!searchResultsEl || !searchInput) return;
        const clicouDentro = event.target.closest(".search") || event.target.closest("#searchResults");
        if (!clicouDentro) {
            searchResultsEl.classList.add("d-none");
        }
    });

    // ==================== Inicialização ====================
    atualizarEstadoBotao();
    atualizarBotoesFavorito();
    renderizarFavoritos();
    renderizarHistoricoFeedback();
    renderizarTopicos();
    atualizarAvisosAuth();
    atualizarInterfaceArtigos();
    verificarNavegacaoPendente();
});
