function initApp() {
    const user = localStorage.getItem('usuario');
    if (user) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('app').style.display = 'flex';
        loadProfile();
        showTab('dashboard', document.querySelector('.nav-item'));
        initializeAnimations();
        updateCountdown();
    } else {
        document.getElementById('login-screen').style.display = 'flex';
    }
}

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const usuario = document.getElementById('usuario').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const cargo = document.getElementById('cargo').value.trim();

    localStorage.setItem('usuario', usuario);
    localStorage.setItem('empresa', empresa);
    localStorage.setItem('cargo', cargo);

    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'flex';

    setTimeout(() => {
        loadProfile();
        showTab('dashboard', document.querySelector('.nav-item'));
        initializeAnimations();
        updateCountdown();
    }, 100);
});

function loadProfile() {
    const usuario = localStorage.getItem('usuario') || 'Usuário';
    const empresa = localStorage.getItem('empresa') || 'Empresa';
    const cargo = localStorage.getItem('cargo') || 'Cargo';

    document.getElementById('user-name').textContent = usuario;
    document.getElementById('profile-user').textContent = usuario;
    document.getElementById('profile-empresa').textContent = empresa;
    document.getElementById('profile-cargo').textContent = cargo;

    document.getElementById('header-user').textContent = usuario;
    document.getElementById('header-cargo').textContent = cargo;
}

function toggleSidebar() {
    if (window.innerWidth >= 769) {
        return;
    }
    document.getElementById('sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function showTab(tabName, triggerEl) {
    document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
    const targetTab = document.querySelector('.' + tabName);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (triggerEl) {
        triggerEl.classList.add('active');
    }

    if (window.innerWidth < 769) {
        document.getElementById('sidebar').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    }
}

function filterRanking(sector) {
    const items = document.querySelectorAll('#ranking-list .ranking-item');
    items.forEach(item => {
        item.style.display = sector === 'all' || item.textContent.toLowerCase().includes(sector) ? 'flex' : 'none';
    });
}

function filterMetas(type) {
    const items = document.querySelectorAll('.meta-item');
    items.forEach(item => {
        item.style.display = type === 'all' || item.classList.contains(type) ? 'block' : 'none';
    });
}

function openUploadModal() {
    document.getElementById('upload-modal').style.display = 'flex';
}

function showReportModal() {
    document.getElementById('report-modal').style.display = 'flex';
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}

function redeemReward(points, rewardName) {
    if (confirm(`Resgatar por ${points} pontos?`)) {
        const historyList = document.getElementById('reward-history');
        const entry = document.createElement('li');
        entry.textContent = `Resgatado: ${rewardName} (${points} pts)`;
        historyList.prepend(entry);
        alert('Prêmio resgatado com sucesso!');
    }
}

function acceptChallenge() {
    alert('Desafio aceito! Ganhe 50 XP extra.');
}

function challengeFriend() {
    alert('Desafio enviado para amigo!');
}

function shareImpact() {
    alert('Impacto compartilhado nas redes sociais!');
}

function joinCampaign() {
    const button = document.getElementById('campaign-btn');
    button.textContent = 'Participando';
    button.disabled = true;
    button.classList.add('btn-ghost');
    alert('Você entrou na campanha!');
}

function changeAvatar() {
    alert('Função de mudança de avatar em desenvolvimento.');
}

function showNotifications() {
    document.getElementById('notifications-modal').style.display = 'flex';
}

function submitUpload() {
    alert('Comprovação enviada!');
    closeModal();
}

function toggleEditMode() {
    const editButton = document.getElementById('edit-btn');
    const saveButton = document.getElementById('save-btn');
    const perfilDados = document.getElementById('perfil-dados');

    const usuario = document.getElementById('profile-user').textContent;
    const empresa = document.getElementById('profile-empresa').textContent;
    const cargo = document.getElementById('profile-cargo').textContent;

    perfilDados.innerHTML = `
        <label><strong>Usuário:</strong>
            <input type="text" id="edit-user" value="${usuario}">
        </label>
        <label><strong>Empresa:</strong>
            <input type="text" id="edit-empresa" value="${empresa}">
        </label>
        <label><strong>Cargo:</strong>
            <input type="text" id="edit-cargo" value="${cargo}">
        </label>
        <p>Histórico: 20 metas</p>
        <p>Nível: 5 - Eco-Warrior</p>
        <p>Medalhas: 5</p>
    `;

    editButton.style.display = 'none';
    saveButton.style.display = 'inline-flex';
}

function saveProfile() {
    const usuario = document.getElementById('edit-user').value.trim();
    const empresa = document.getElementById('edit-empresa').value.trim();
    const cargo = document.getElementById('edit-cargo').value.trim();

    localStorage.setItem('usuario', usuario);
    localStorage.setItem('empresa', empresa);
    localStorage.setItem('cargo', cargo);

    document.getElementById('perfil-dados').innerHTML = `
        <p><strong>Usuário:</strong> <span id="profile-user">${usuario}</span></p>
        <p><strong>Empresa:</strong> <span id="profile-empresa">${empresa}</span></p>
        <p><strong>Cargo:</strong> <span id="profile-cargo">${cargo}</span></p>
        <p>Histórico: 20 metas</p>
        <p>Nível: 5 - Eco-Warrior</p>
        <p>Medalhas: 5</p>
    `;

    document.getElementById('edit-btn').style.display = 'inline-flex';
    document.getElementById('save-btn').style.display = 'none';
    loadProfile();
}

function updateCountdown() {
    const countdown = document.getElementById('countdown');
    if (!countdown) return;

    let days = 3;
    setInterval(() => {
        if (days > 0) {
            days -= 1;
            countdown.textContent = `${days} dias`;
        }
    }, 30000);
}

function initializeAnimations() {
    document.querySelectorAll('.progress-fill').forEach(progress => {
        progress.style.setProperty('--progress-width', progress.style.width);
    });

    document.querySelectorAll('.evolution-chart .bar').forEach(bar => {
        bar.style.setProperty('--bar-height', bar.style.height);
    });

    document.querySelectorAll('.impact-bar').forEach(bar => {
        bar.style.setProperty('--impact-width', bar.style.width);
    });
}

function logout() {
    localStorage.clear();
    document.getElementById('app').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
}