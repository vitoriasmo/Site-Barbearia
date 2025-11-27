// =======================================================
// LOGIN SIMPLES (PARA TIPO DE USUÁRIO)
// =======================================================
function entrar() {
    const nome = document.getElementById("nome").value;
    const tipo = document.getElementById("tipoUsuario").value;

    localStorage.setItem("nome", nome);

    if (tipo === "cliente") {
        window.location.href = "dashboard_cliente.html";
    } else {
        window.location.href = "dashboard_profissional.html";
    }
}

// Mostra nome no dashboard
window.onload = () => {
    const userName = localStorage.getItem("nome");
    if (document.getElementById("userName")) {
        document.getElementById("userName").innerText = userName;
    }
};

// =======================================================
// BANCO FAKE - LOCALSTORAGE
// =======================================================

// Cadastrar usuário
function cadastrarUsuario(nome, email, senha) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.find(u => u.email === email)) {
        return { sucesso: false, mensagem: "Este e-mail já está cadastrado!" };
    }

    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    return { sucesso: true, mensagem: "Cadastro realizado!" };
}

// Login
function loginUsuario(email, senha) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let user = usuarios.find(u => u.email === email && u.senha === senha);

    if (!user) {
        return { sucesso: false, mensagem: "E-mail ou senha incorretos!" };
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(user));
    return { sucesso: true };
}

function usuarioEstaLogado() {
    return localStorage.getItem("usuarioLogado") !== null;
}

function usuarioLogado() {
    return JSON.parse(localStorage.getItem("usuarioLogado"));
}

function logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
}

// =======================================================
// EVENTOS DOS FORMULÁRIOS
// =======================================================

document.addEventListener("DOMContentLoaded", () => {

    // Login
    const formLogin = document.getElementById("formLogin");
    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();

            let email = document.getElementById("loginEmail").value;
            let senha = document.getElementById("loginSenha").value;

            let resultado = loginUsuario(email, senha);

            if (!resultado.sucesso) {
                alert("E-mail ou senha incorretos!");
                return;
            }

            window.location.href = "dashboard.html";
        });
    }

    // Cadastro
    const formCadastro = document.getElementById("formCadastro");
    if (formCadastro) {
        formCadastro.addEventListener("submit", (e) => {
            e.preventDefault();

            let nome = document.getElementById("cadNome").value;
            let email = document.getElementById("cadEmail").value;
            let senha = document.getElementById("cadSenha").value;

            let resultado = cadastrarUsuario(nome, email, senha);

            alert(resultado.mensagem);

            if (resultado.sucesso) {
                window.location.href = "login.html";
            }
        });
    }

    // Proteção do dashboard
    if (window.location.pathname.includes("dashboard.html")) {
        if (!usuarioEstaLogado()) {
            window.location.href = "login.html";
        }
    }

    // Carregar agenda no dashboard
    carregarAgenda();
});

// =======================================================
// AGENDA FAKE
// =======================================================

const horariosFake = [
    { hora: "08:00", cliente: "Maria Souza", servico: "Escova" },
    { hora: "09:30", cliente: "João Costa", servico: "Corte Masculino" },
    { hora: "11:00", cliente: "Ana Lima", servico: "Progressiva" },
    { hora: "14:00", cliente: "Victor Silva", servico: "Barba" },
    { hora: "16:30", cliente: "Camila Torres", servico: "Coloração" }
];

function carregarAgenda() {
    const agendaDiv = document.getElementById("agenda");
    if (!agendaDiv) return;

    agendaDiv.innerHTML = "";

    horariosFake.forEach(item => {
        agendaDiv.innerHTML += `
            <div class="agenda-item">
                <div>
                    <div class="agenda-time">${item.hora}</div>
                    <div>${item.cliente} — ${item.servico}</div>
                </div>
                <button class="btn-cancel">Cancelar</button>
            </div>
        `;
    });
}
