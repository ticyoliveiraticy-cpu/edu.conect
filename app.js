// ==================== DADOS SIMULADOS ====================
const aulasData = [
    {
        id: 1,
        titulo: 'Álgebra Básica',
        categoria: 'matematica',
        professor: 'Prof. Carlos Silva',
        descricao: 'Aprenda os fundamentos da álgebra com exercícios práticos',
        preco: 50,
        nivel: 'Fundamental',
        duracao: '1h',
        icon: '🔢'
    },
    {
        id: 2,
        titulo: 'Geometria Plana',
        categoria: 'matematica',
        professor: 'Prof. Ana Costa',
        descricao: 'Domine as formas e ângulos da geometria',
        preco: 50,
        nivel: 'Fundamental',
        duracao: '1h',
        icon: '📐'
    },
    {
        id: 3,
        titulo: 'Interpretação de Textos',
        categoria: 'portugues',
        professor: 'Prof. Maria Santos',
        descricao: 'Técnicas para melhorar sua compreensão de leitura',
        preco: 45,
        nivel: 'Fundamental',
        duracao: '1h',
        icon: '📖'
    },
    {
        id: 4,
        titulo: 'Redação para ENEM',
        categoria: 'portugues',
        professor: 'Prof. João Pedro',
        descricao: 'Prepare-se para a redação do ENEM com dicas práticas',
        preco: 60,
        nivel: 'Médio',
        duracao: '1.5h',
        icon: '✍️'
    },
    {
        id: 5,
        titulo: 'Biologia Celular',
        categoria: 'ciencias',
        professor: 'Prof. Fernanda Lima',
        descricao: 'Entenda a estrutura e função das células',
        preco: 55,
        nivel: 'Fundamental',
        duracao: '1.5h',
        icon: '🧬'
    },
    {
        id: 6,
        titulo: 'Física Quântica',
        categoria: 'ciencias',
        professor: 'Prof. Roberto Alves',
        descricao: 'Introdução aos conceitos da física moderna',
        preco: 70,
        nivel: 'Médio',
        duracao: '2h',
        icon: '⚛️'
    },
    {
        id: 7,
        titulo: 'História do Brasil',
        categoria: 'historia',
        professor: 'Prof. Patricia Oliveira',
        descricao: 'Conheça os principais eventos da história brasileira',
        preco: 45,
        nivel: 'Fundamental',
        duracao: '1h',
        icon: '🇧🇷'
    },
    {
        id: 8,
        titulo: 'Revolução Francesa',
        categoria: 'historia',
        professor: 'Prof. Lucas Martins',
        descricao: 'Estude um dos eventos mais importantes da história',
        preco: 50,
        nivel: 'Médio',
        duracao: '1.5h',
        icon: '🏰'
    }
];

const recursosData = [
    {
        id: 1,
        titulo: 'Videoaulas Gravadas',
        descricao: 'Acesso a biblioteca com centenas de videoaulas',
        icon: '📹'
    },
    {
        id: 2,
        titulo: 'Exercícios Práticos',
        descricao: 'Banco de exercícios com gabarito comentado',
        icon: '📝'
    },
    {
        id: 3,
        titulo: 'Materiais de Estudo',
        descricao: 'PDFs, resumos e guias de estudo',
        icon: '📚'
    },
    {
        id: 4,
        titulo: 'Simulados Online',
        descricao: 'Simulados com cronômetro e análise de desempenho',
        icon: '⏱️'
    },
    {
        id: 5,
        titulo: 'Comunidade de Alunos',
        descricao: 'Fórum para tirar dúvidas com colegas',
        icon: '👥'
    },
    {
        id: 6,
        titulo: 'Certificados',
        descricao: 'Certificados de conclusão para cada curso',
        icon: '🏆'
    }
];

// ==================== ESTADO DA APLICAÇÃO ====================
let currentUser = null;
let filtroAtual = 'todas';
let agendamentos = [];
let usuarios = [];

// Carregar dados do localStorage
function carregarDados() {
    const usuariosArmazenados = localStorage.getItem('usuarios');
    const agendamentosArmazenados = localStorage.getItem('agendamentos');
    const usuarioLogado = localStorage.getItem('usuarioLogado');

    if (usuariosArmazenados) usuarios = JSON.parse(usuariosArmazenados);
    if (agendamentosArmazenados) agendamentos = JSON.parse(agendamentosArmazenados);
    if (usuarioLogado) currentUser = JSON.parse(usuarioLogado);
}

function salvarDados() {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
    if (currentUser) {
        localStorage.setItem('usuarioLogado', JSON.stringify(currentUser));
    }
}

// ==================== GERENCIAMENTO DE MODAIS ====================
function abrirModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function fecharModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Fechar modal ao clicar no X
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

// Fechar modal ao clicar fora
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

// ==================== AUTENTICAÇÃO ====================
document.getElementById('btnLogin').addEventListener('click', () => {
    abrirModal('loginModal');
});

document.getElementById('btnSignup').addEventListener('click', () => {
    abrirModal('signupModal');
});

document.getElementById('switchToSignup').addEventListener('click', (e) => {
    e.preventDefault();
    fecharModal('loginModal');
    abrirModal('signupModal');
});

document.getElementById('switchToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    fecharModal('signupModal');
    abrirModal('loginModal');
});

// Formulário de Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const usuario = usuarios.find(u => u.email === email && u.password === password);
    
    if (usuario) {
        currentUser = usuario;
        salvarDados();
        fecharModal('loginModal');
        atualizarNavegacao();
        mostrarNotificacao('Login realizado com sucesso!', 'success');
        document.getElementById('loginForm').reset();
    } else {
        mostrarNotificacao('Email ou senha inválidos', 'error');
    }
});

// Formulário de Cadastro
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const role = document.getElementById('signupRole').value;
    
    // Verificar se email já existe
    if (usuarios.some(u => u.email === email)) {
        mostrarNotificacao('Este email já está cadastrado', 'error');
        return;
    }
    
    const novoUsuario = {
        id: Date.now(),
        name,
        email,
        password,
        role,
        dataCadastro: new Date().toLocaleDateString()
    };
    
    usuarios.push(novoUsuario);
    currentUser = novoUsuario;
    salvarDados();
    fecharModal('signupModal');
    atualizarNavegacao();
    mostrarNotificacao('Cadastro realizado com sucesso!', 'success');
    document.getElementById('signupForm').reset();
});

// Logout
document.getElementById('btnLogout').addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('usuarioLogado');
    atualizarNavegacao();
    mostrarNotificacao('Você foi desconectado', 'success');
});

// Atualizar navegação baseado no estado de login
function atualizarNavegacao() {
    const navAuth = document.getElementById('navAuth');
    const userMenu = document.getElementById('userMenu');
    
    if (currentUser) {
        navAuth.style.display = 'none';
        userMenu.style.display = 'flex';
    } else {
        navAuth.style.display = 'flex';
        userMenu.style.display = 'none';
    }
}

// ==================== PERFIL DO USUÁRIO ====================
document.getElementById('btnProfile').addEventListener('click', () => {
    if (currentUser) {
        const profileContent = document.getElementById('profileContent');
        profileContent.innerHTML = `
            <div class="profile-info">
                <p><strong>Nome:</strong> ${currentUser.name}</p>
                <p><strong>Email:</strong> ${currentUser.email}</p>
                <p><strong>Tipo:</strong> ${currentUser.role === 'estudante' ? 'Estudante' : 'Professor'}</p>
                <p><strong>Data de Cadastro:</strong> ${currentUser.dataCadastro}</p>
                <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid #e5e7eb;">
                <h3>Meus Agendamentos</h3>
                <div id="meuAgendamentos">
                    ${agendamentos.filter(a => a.usuarioId === currentUser.id).length > 0 
                        ? agendamentos.filter(a => a.usuarioId === currentUser.id).map(a => `
                            <div style="background: #f9fafb; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                                <p><strong>${a.aulaTitulo}</strong></p>
                                <p>Data: ${a.data}</p>
                                <p>Hora: ${a.hora}</p>
                                <p>Plano: ${a.plano}</p>
                            </div>
                        `).join('')
                        : '<p style="color: #6b7280;">Você ainda não agendou nenhuma aula</p>'
                    }
                </div>
            </div>
        `;
        abrirModal('profileModal');
    }
});

// ==================== RENDERIZAR AULAS ====================
function renderizarAulas(filtro = 'todas') {
    const aulasGrid = document.getElementById('aulasGrid');
    
    let aulasFiltradas = aulasData;
    if (filtro !== 'todas') {
        aulasFiltradas = aulasData.filter(a => a.categoria === filtro);
    }
    
    aulasGrid.innerHTML = aulasFiltradas.map(aula => `
        <div class="aula-card">
            <div class="aula-header">
                <div class="aula-icon">${aula.icon}</div>
                <div class="aula-title">${aula.titulo}</div>
                <div class="aula-professor">${aula.professor}</div>
            </div>
            <div class="aula-body">
                <p class="aula-description">${aula.descricao}</p>
                <div class="aula-info">
                    <div class="aula-info-item">
                        <span>📊</span>
                        <span>${aula.nivel}</span>
                    </div>
                    <div class="aula-info-item">
                        <span>⏱️</span>
                        <span>${aula.duracao}</span>
                    </div>
                </div>
                <div class="aula-price">R$ ${aula.preco}</div>
                <div class="aula-footer">
                    <button class="btn-primary" onclick="agendar(${aula.id}, '${aula.titulo}')">
                        Agendar
                    </button>
                    <button class="btn-outline" onclick="adicionarFavorito(${aula.id})">
                        ❤️ Favoritar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ==================== RENDERIZAR RECURSOS ====================
function renderizarRecursos() {
    const recursosGrid = document.getElementById('recursosGrid');
    
    recursosGrid.innerHTML = recursosData.map(recurso => `
        <div class="recurso-card">
            <div class="recurso-icon">${recurso.icon}</div>
            <div class="recurso-title">${recurso.titulo}</div>
            <p class="recurso-description">${recurso.descricao}</p>
        </div>
    `).join('');
}

// ==================== AGENDAMENTO DE AULAS ====================
function agendar(aulaId, aulaTitulo) {
    if (!currentUser) {
        mostrarNotificacao('Você precisa estar logado para agendar uma aula', 'warning');
        abrirModal('loginModal');
        return;
    }
    
    document.getElementById('aulaId').value = aulaId;
    document.getElementById('aulaTitle').value = aulaTitulo;
    abrirModal('agendamentoModal');
}

document.getElementById('agendamentoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const aulaId = document.getElementById('aulaId').value;
    const data = document.getElementById('dataAula').value;
    const hora = document.getElementById('horaAula').value;
    const plano = document.getElementById('planoAula').value;
    const aulaTitulo = document.getElementById('aulaTitle').value;
    
    const agendamento = {
        id: Date.now(),
        usuarioId: currentUser.id,
        aulaId,
        aulaTitulo,
        data,
        hora,
        plano,
        dataAgendamento: new Date().toLocaleDateString()
    };
    
    agendamentos.push(agendamento);
    salvarDados();
    fecharModal('agendamentoModal');
    mostrarNotificacao('Aula agendada com sucesso! Verifique seu email para confirmação.', 'success');
    document.getElementById('agendamentoForm').reset();
});

// ==================== FAVORITOS ====================
function adicionarFavorito(aulaId) {
    if (!currentUser) {
        mostrarNotificacao('Você precisa estar logado para favoritar', 'warning');
        abrirModal('loginModal');
        return;
    }
    
    mostrarNotificacao('Aula adicionada aos favoritos!', 'success');
}

// ==================== FILTROS ====================
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        filtroAtual = this.dataset.filter;
        renderizarAulas(filtroAtual);
    });
});

// ==================== NAVEGAÇÃO SUAVE ====================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            
            // Atualizar links ativos
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.querySelector(`a[href="${href}"]`).classList.add('active');
        }
    });
});

// ==================== FORMULÁRIO DE CONTATO ====================
document.getElementById('contatoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    mostrarNotificacao('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    this.reset();
});

// ==================== NOTIFICAÇÕES ====================
function mostrarNotificacao(mensagem, tipo = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${tipo}`;
    notification.textContent = mensagem;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== BOTÃO "COMEÇAR AGORA" ====================
document.getElementById('btnGetStarted').addEventListener('click', () => {
    if (!currentUser) {
        abrirModal('signupModal');
    } else {
        document.querySelector('a[href="#aulas"]').click();
    }
});

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', function() {
    carregarDados();
    atualizarNavegacao();
    renderizarAulas();
    renderizarRecursos();
    
    // Scroll para atualizar links ativos
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
});

// ==================== ANIMAÇÃO DE ENTRADA ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.aula-card, .recurso-card, .proposta-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});
