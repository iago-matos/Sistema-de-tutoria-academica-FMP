const ICONS = {
    book:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    home:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    users:    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    calendar: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    star:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    bell:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    logout:   '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    search:   '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    check:    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x:        '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    settings: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    plus:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    chat:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    send:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    award:    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>',
    swap:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    more:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/><circle cx="5" cy="12" r="1.2"/></svg>',
    help:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    lock:     '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
};

const NAV_MENUS = {
    tutor: [
        { id: "inicio", label: "Início", href: "dashboard.html", icon: "home" },
        { id: "solicitacoes", label: "Solicitações", href: "solicitacoes.html", icon: "users" },
        { id: "mensagens", label: "Mensagens", href: "mensagens.html", icon: "chat" },
        { id: "agenda", label: "Agenda", href: "agenda.html", icon: "calendar" },
        { id: "disciplinas", label: "Disciplinas", href: "disciplinas.html", icon: "book" },
        { id: "avaliacoes", label: "Avaliações", href: "avaliacoes.html", icon: "star" }
    ],
    estudante: [
        { id: "inicio", label: "Início", href: "dashboard.html", icon: "home" },
        { id: "tutores", label: "Tutores", href: "buscar-tutores.html", icon: "users" },
        { id: "solicitacoes", label: "Solicitações", href: "meus-agendamentos.html", icon: "calendar" },
        { id: "mensagens", label: "Mensagens", href: "mensagens.html", icon: "chat" },
        { id: "avaliacoes", label: "Avaliações", href: "avaliacoes.html", icon: "star" },
        // Some quando o estudante ja e tutor (ai aparece "Área do tutor")
        { id: "candidatar", label: "Candidatar-se", href: "candidatar-se.html", icon: "award", ocultarSeTutor: true }
    ],
    admin: [
        { id: "inicio", label: "Início", href: "dashboard.html", icon: "home" },
        { id: "aprovacoes", label: "Aprovações", href: "aprovacoes.html", icon: "check" },
        { id: "disciplinas", label: "Disciplinas", href: "disciplinas.html", icon: "book" },
        { id: "avaliacoes", label: "Avaliações", href: "avaliacoes.html", icon: "star" },
        { id: "usuarios", label: "Usuários", href: "usuarios.html", icon: "settings" }
    ]
};

function icon(name) {
    return ICONS[name] || "";
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
}

function formatLongDate(date) {
    const options = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
    const formatted = date.toLocaleDateString("pt-BR", options);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

// Secao do manual (ajuda.html) de cada perfil
const AJUDA_ANCORA = { estudante: "estudante", tutor: "tutor", admin: "coordenacao" };

function renderSidebar(role, activeNav) {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    const user = getStoredUser();
    const ehTutor = temPerfil(user, "TUTOR");
    const menu = (NAV_MENUS[role] || []).filter(function (item) {
        return !(item.ocultarSeTutor && ehTutor);
    });
    const navItems = menu.map(function (item) {
        const activeClass = item.id === activeNav ? " active" : "";
        return '<li><a class="nav-link' + activeClass + '" href="' + item.href + '"'
            + (item.id === activeNav ? ' aria-current="page"' : "") + ">"
            + icon(item.icon)
            + "<span>" + item.label + "</span>"
            + '<span class="notif-badge" data-badge="' + item.id + '" hidden></span>'
            + "</a></li>";
    }).join("");

    sidebar.innerHTML = '<div class="brand">'
        + '<div class="brand-mark">' + icon("book") + "</div>"
        + '<div class="brand-text"><strong>Tutoria Acadêmica</strong></div>'
        + "</div>"
        + '<nav aria-label="Menu principal"><ul class="nav-list">' + navItems + "</ul></nav>"
        + '<div class="sidebar-footer">'
        + botaoTrocarArea(role, user)
        + '<button class="nav-link" type="button" data-action="notifications" aria-haspopup="dialog" aria-expanded="false">'
        + icon("bell") + "<span>Notificações</span>"
        + '<span class="notif-badge" id="notifBadge" hidden></span></button>'
        + '<button class="nav-link" type="button" data-action="alterar-senha">'
        + icon("lock") + "<span>Alterar senha</span></button>"
        + '<button class="nav-link" type="button" data-action="logout">'
        + icon("logout") + "<span>Sair</span></button>"
        + "</div>";

    renderTabBar(role, activeNav, menu, user);

    // Botao "?" (canto da tela): abre o manual na secao do perfil
    if (!document.querySelector(".help-btn")) {
        const helpBtn = document.createElement("a");
        helpBtn.className = "help-btn";
        helpBtn.href = "../ajuda.html#" + (AJUDA_ANCORA[role] || "inicio");
        helpBtn.target = "_blank";
        helpBtn.rel = "noopener";
        helpBtn.title = "Ajuda: manual do sistema";
        helpBtn.setAttribute("aria-label", "Ajuda: abrir o manual do sistema");
        helpBtn.textContent = "?";
        document.body.appendChild(helpBtn);
    }
}

// ── Barra de abas (celular) ─────────────────────────────────────────────────
// Em telas estreitas a HIG usa uma barra de abas no rodape: ate 5 destinos,
// icone + rotulo curto. Os 4 primeiros itens do menu viram abas; o resto, mais
// "Área do tutor/estudante", "Alterar senha", "Ajuda" e "Sair", fica em "Mais".
const ABAS_VISIVEIS = 4;

function renderTabBar(role, activeNav, menu, user) {
    const anterior = document.getElementById("tabbar");
    if (anterior) anterior.remove();
    const folhaAnterior = document.getElementById("maisSheet");
    if (folhaAnterior) folhaAnterior.remove();

    // "Mais" sempre existe (senha, ajuda, sair): no maximo 4 abas + "Mais" = 5
    const cabe = menu.length <= ABAS_VISIVEIS;
    const abas = cabe ? menu : menu.slice(0, ABAS_VISIVEIS);
    const extras = cabe ? [] : menu.slice(ABAS_VISIVEIS);
    const maisAtivo = extras.some(function (item) { return item.id === activeNav; });

    const barra = document.createElement("nav");
    barra.id = "tabbar";
    barra.className = "tabbar";
    barra.setAttribute("aria-label", "Menu principal");
    barra.innerHTML = abas.map(function (item) {
        const ativo = item.id === activeNav;
        return '<a class="tab' + (ativo ? " active" : "") + '" href="' + item.href + '"' + (ativo ? ' aria-current="page"' : "") + ">"
            + icon(item.icon)
            + '<span class="tab-label">' + item.label + "</span>"
            + '<span class="notif-badge" data-badge="' + item.id + '" hidden></span>'
            + "</a>";
    }).join("")
        + '<button class="tab' + (maisAtivo ? " active" : "") + '" type="button" data-action="mais" aria-haspopup="dialog" aria-expanded="false">'
        + icon("more") + '<span class="tab-label">Mais</span></button>';
    document.body.appendChild(barra);

    const linkExtra = function (item) {
        const ativo = item.id === activeNav;
        return '<li><a class="nav-link' + (ativo ? " active" : "") + '" href="' + item.href + '"' + (ativo ? ' aria-current="page"' : "") + ">"
            + icon(item.icon) + "<span>" + item.label + "</span>"
            + '<span class="notif-badge" data-badge="' + item.id + '" hidden></span></a></li>';
    };
    const trocar = botaoTrocarArea(role, user);

    const folha = document.createElement("div");
    folha.id = "maisSheet";
    folha.className = "sheet-overlay";
    folha.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="maisSheetTitulo">'
        + '<div class="sheet-handle" aria-hidden="true"></div>'
        + '<h2 class="sheet-title" id="maisSheetTitulo">Mais opções</h2>'
        + (extras.length || trocar ? '<ul class="sheet-list">' + extras.map(linkExtra).join("") + (trocar ? "<li>" + trocar + "</li>" : "") + "</ul>" : "")
        + '<ul class="sheet-list">'
        + '<li><button class="nav-link" type="button" data-sheet="senha">' + icon("lock") + "<span>Alterar senha</span></button></li>"
        + '<li><a class="nav-link" href="../ajuda.html#' + (AJUDA_ANCORA[role] || "inicio") + '" target="_blank" rel="noopener">' + icon("help") + "<span>Ajuda</span></a></li>"
        + '<li><button class="nav-link sair" type="button" data-sheet="sair">' + icon("logout") + "<span>Sair</span></button></li>"
        + "</ul></div>";
    document.body.appendChild(folha);

    const botaoMais = barra.querySelector("[data-action='mais']");
    const fechar = function () {
        if (!folha.classList.contains("open")) return;
        folha.classList.remove("open");
        botaoMais.setAttribute("aria-expanded", "false");
        botaoMais.focus();
    };
    botaoMais.addEventListener("click", function () {
        folha.classList.add("open");
        botaoMais.setAttribute("aria-expanded", "true");
        const primeiro = folha.querySelector(".nav-link");
        if (primeiro) primeiro.focus();
    });
    folha.addEventListener("click", function (event) {
        if (event.target === folha) fechar();
    });
    folha.addEventListener("keydown", function (event) {
        if (event.key === "Escape") fechar();
    });
    folha.querySelector("[data-sheet='senha']").addEventListener("click", function () {
        fechar();
        abrirModalSenha();
    });
    folha.querySelector("[data-sheet='sair']").addEventListener("click", function () {
        logout();
    });
    const trocarNaFolha = folha.querySelector(".trocar-area");
    if (trocarNaFolha) {
        trocarNaFolha.addEventListener("click", function () {
            lembrarArea(trocarNaFolha.getAttribute("data-perfil"));
        });
    }
}

// Quem e estudante e tutor (candidatura aprovada) troca de area por aqui
const OUTRA_AREA = {
    estudante: { perfil: "TUTOR", pasta: "tutor", rotulo: "Área do tutor" },
    tutor: { perfil: "ESTUDANTE", pasta: "estudante", rotulo: "Área do estudante" }
};

function botaoTrocarArea(role, user) {
    const outra = OUTRA_AREA[role];
    if (!outra || !temPerfil(user, outra.perfil)) return "";
    return '<a class="nav-link trocar-area" href="../' + outra.pasta + '/dashboard.html" data-perfil="' + outra.perfil + '">'
        + icon("swap") + "<span>" + outra.rotulo + "</span></a>";
}

function renderPageHeader(options) {
    const header = document.getElementById("pageHeader");
    if (!header) return;

    const config = options || {};
    const user = getStoredUser();
    const firstName = user && user.nome ? user.nome.split(" ")[0] : "Usuário";

    if (config.mode === "search") {
        header.innerHTML = '<div class="page-header-row">'
            + "<div>"
            + '<h1 class="page-title">' + escapeHTML(config.title || "Tutores disponíveis") + "</h1>"
            + '<p class="page-subtitle" id="pageSubtitle">' + escapeHTML(config.subtitle || "") + "</p>"
            + "</div>"
            + '<div class="search-box">' + icon("search")
            + '<input type="search" id="searchInput" placeholder="Pesquisar..." aria-label="Pesquisar">'
            + "</div></div>";
        return;
    }

    if (config.mode === "title") {
        header.innerHTML = "<div>"
            + '<h1 class="page-title">' + escapeHTML(config.title || "") + "</h1>"
            + (config.subtitle ? '<p class="page-subtitle">' + escapeHTML(config.subtitle) + "</p>" : "")
            + "</div>";
        return;
    }

    header.innerHTML = "<div>"
        + '<h1 class="page-greeting">' + getGreeting() + ", " + escapeHTML(firstName) + '<span aria-hidden="true"> 👋</span></h1>'
        + '<p class="page-date">' + formatLongDate(new Date()) + "</p>"
        + "</div>";
}

function initAppShell(options) {
    const role = document.body.dataset.role;
    const activeNav = document.body.dataset.nav;

    renderSidebar(role, activeNav);
    renderPageHeader(options && options.header ? options.header : { mode: "greeting" });
    bindLogoutButtons();

    const senhaBtn = document.querySelector("[data-action='alterar-senha']");
    if (senhaBtn) {
        senhaBtn.addEventListener("click", abrirModalSenha);
    }

    const notifBtn = document.querySelector("[data-action='notifications']");
    if (notifBtn) {
        notifBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            alternarPainelNotificacoes(notifBtn);
        });
    }
    const trocar = document.querySelector(".trocar-area");
    if (trocar) {
        trocar.addEventListener("click", function () {
            lembrarArea(trocar.getAttribute("data-perfil"));
        });
    }
    atualizarNotificacoes();
}

// ── Notificacoes (sino) ─────────────────────────────────────────────────────
// Os avisos vem do backend (GET /notificacao), calculados a partir do estado
// atual: somem sozinhos quando a pendencia e resolvida.
let notificacoesAtuais = [];

async function atualizarNotificacoes() {
    try {
        notificacoesAtuais = await fetchNotificacoes() || [];
    } catch (_) {
        return; // sem notificacoes, a pagina continua funcionando
    }

    const total = notificacoesAtuais.reduce(function (soma, n) { return soma + (n.quantidade || 0); }, 0);
    definirBadge(document.getElementById("notifBadge"), total);

    // O menu desta area conta so as mensagens desta area (ex.: "tutor/mensagens.html")
    const role = document.body.dataset.role;
    const mensagens = notificacoesAtuais
        .filter(function (n) { return n.tipo === "MENSAGEM" && String(n.link).indexOf(role + "/") === 0; })
        .reduce(function (soma, n) { return soma + n.quantidade; }, 0);
    document.querySelectorAll("[data-badge='mensagens']").forEach(function (badge) {
        definirBadge(badge, mensagens);
    });

    const painel = document.getElementById("notifPanel");
    if (painel && painel.classList.contains("open")) {
        preencherPainelNotificacoes(painel);
    }
}

function definirBadge(elemento, quantidade) {
    if (!elemento) return;
    elemento.hidden = !quantidade;
    elemento.textContent = quantidade > 99 ? "99+" : String(quantidade || "");
    // Numero solto nao diz nada para o leitor de tela
    if (quantidade) elemento.setAttribute("aria-label", quantidade + (quantidade === 1 ? " nova" : " novas"));
}

function preencherPainelNotificacoes(painel) {
    const lista = painel.querySelector(".notif-list");
    if (!notificacoesAtuais.length) {
        lista.innerHTML = '<div class="notif-empty">' + icon("check") + "<p>Tudo em dia! Nenhuma notificação.</p></div>";
        return;
    }
    lista.innerHTML = notificacoesAtuais.map(function (n) {
        return '<a class="notif-item notif-' + escapeHTML(String(n.tipo).toLowerCase()) + '" href="../' + escapeHTML(n.link) + '">'
            + '<span class="notif-dot" aria-hidden="true"></span>'
            + '<span class="notif-text"><strong>' + escapeHTML(n.titulo) + "</strong>"
            + "<span>" + escapeHTML(n.descricao) + "</span></span></a>";
    }).join("");
}

function alternarPainelNotificacoes(botao) {
    let painel = document.getElementById("notifPanel");
    if (!painel) {
        painel = document.createElement("div");
        painel.id = "notifPanel";
        painel.className = "notif-panel";
        painel.setAttribute("role", "dialog");
        painel.setAttribute("aria-label", "Notificações");
        painel.innerHTML = '<div class="notif-header"><strong>Notificações</strong>'
            + '<button class="modal-close" type="button" aria-label="Fechar">' + icon("x") + "</button></div>"
            + '<div class="notif-list"></div>';
        document.body.appendChild(painel);

        const fechar = function () {
            painel.classList.remove("open");
            botao.setAttribute("aria-expanded", "false");
        };
        painel.querySelector(".modal-close").addEventListener("click", fechar);
        painel.addEventListener("click", function (event) { event.stopPropagation(); });
        document.addEventListener("click", fechar);
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") fechar();
        });
    }

    const abrir = !painel.classList.contains("open");
    painel.classList.toggle("open", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    if (abrir) {
        preencherPainelNotificacoes(painel);
        atualizarNotificacoes();
    }
}

// ── Modal "Alterar senha" (disponivel em todas as paginas logadas) ──────────
function senhaField(id, label, autocomplete) {
    return '<div class="field"><label for="' + id + '">' + label + "</label>"
        + '<input type="password" id="' + id + '" required minlength="8" maxlength="72" autocomplete="' + autocomplete + '"></div>';
}

function criarModalSenha() {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "senhaModalOverlay";
    overlay.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="senhaModalTitle">'
        + '<div class="modal-header"><div>'
        + '<div class="modal-title" id="senhaModalTitle">Alterar senha</div>'
        + '<div class="modal-subtitle">A nova senha precisa ter no mínimo 8 caracteres.</div>'
        + '</div><button class="modal-close" type="button" data-action="fechar-senha" aria-label="Fechar">' + icon("x") + "</button></div>"
        + '<form class="modal-body" id="senhaForm">'
        + senhaField("senhaAtual", "Senha atual", "current-password")
        + senhaField("novaSenha", "Nova senha", "new-password")
        + senhaField("confirmarSenha", "Confirme a nova senha", "new-password")
        + '<div id="senhaFeedback" class="feedback" role="status" hidden></div>'
        + "</form>"
        + '<div class="modal-footer">'
        + '<button class="btn secondary" type="button" data-action="fechar-senha">Cancelar</button>'
        + '<button class="btn" type="submit" form="senhaForm">Salvar nova senha</button>'
        + "</div></div>";
    document.body.appendChild(overlay);

    overlay.querySelectorAll("[data-action='fechar-senha']").forEach(function (btn) {
        btn.addEventListener("click", fecharModalSenha);
    });
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) fecharModalSenha();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") fecharModalSenha();
    });

    document.getElementById("senhaForm").addEventListener("submit", async function (event) {
        event.preventDefault();

        const senhaAtual = document.getElementById("senhaAtual").value;
        const novaSenha = document.getElementById("novaSenha").value;

        if (novaSenha !== document.getElementById("confirmarSenha").value) {
            showFeedback("senhaFeedback", "A confirmação não confere com a nova senha.", "error");
            return;
        }

        try {
            await putJSON("/usuario/me/senha", { senhaAtual: senhaAtual, novaSenha: novaSenha });
            showFeedback("senhaFeedback", "Senha alterada com sucesso!", "success");
            setTimeout(fecharModalSenha, 1500);
        } catch (error) {
            showFeedback("senhaFeedback", error.message, "error");
        }
    });

    return overlay;
}

function abrirModalSenha() {
    const overlay = document.getElementById("senhaModalOverlay") || criarModalSenha();
    overlay.classList.add("open");
    document.getElementById("senhaAtual").focus();
}

function fecharModalSenha() {
    const overlay = document.getElementById("senhaModalOverlay");
    if (!overlay) return;
    overlay.classList.remove("open");
    document.getElementById("senhaForm").reset();
    document.getElementById("senhaFeedback").hidden = true;
}

function bindSearchInput(onSearch) {
    const input = document.getElementById("searchInput");
    if (!input || typeof onSearch !== "function") return;

    input.addEventListener("input", function () {
        onSearch(input.value.trim().toLowerCase());
    });
}

function updatePageSubtitle(text) {
    setText("pageSubtitle", text);
}
