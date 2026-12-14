const loginForm = document.querySelector("#loginForm");
const nameField = document.querySelector("#nameField");
const accountTypeField = document.querySelector("#accountTypeField");
const loginTitle = document.querySelector("#loginTitle");
const loginSubtitle = document.querySelector("#loginSubtitle");
const loginSubmit = document.querySelector("#loginSubmit");
const loginSwitch = document.querySelector("#loginSwitch");
const switchText = document.querySelector("#switchText");
const rememberRow = document.querySelector("#rememberRow");
let creatingAccount = false;

document.querySelector("#welcomeNext").addEventListener("click", () => {
  const welcome = document.querySelector("#welcomeScreen");
  welcome.classList.add("dismissed");
  welcome.setAttribute("aria-hidden", "true");
  setTimeout(() => welcome.remove(), 350);
  document.querySelector("#loginEmail").focus();
});

function setLoginMode(createAccount) {
  creatingAccount = createAccount;
  nameField.hidden = !createAccount;
  accountTypeField.hidden = !createAccount;
  document.querySelector("#loginName").required = createAccount;
  document.querySelector("#loginPassword").autocomplete = createAccount ? "new-password" : "current-password";
  rememberRow.hidden = createAccount;
  loginTitle.textContent = createAccount ? "Criar conta" : "Entrar";
  loginSubtitle.textContent = createAccount ? "Preencha os dados para começar." : "Acesse a sua conta para continuar.";
  loginSubmit.textContent = createAccount ? "Criar minha conta" : "Entrar na conta";
  switchText.textContent = createAccount ? "Já tem conta?" : "Ainda não tem conta?";
  loginSwitch.textContent = createAccount ? "Entrar" : "Criar conta";
  document.querySelector("#loginMessage").textContent = "";
}

loginSwitch.addEventListener("click", () => setLoginMode(!creatingAccount));

document.querySelector("#togglePassword").addEventListener("click", () => {
  const password = document.querySelector("#loginPassword");
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  document.querySelector("#togglePassword").textContent = show ? "○" : "◉";
  document.querySelector("#togglePassword").setAttribute("aria-label", show ? "Ocultar palavra-passe" : "Mostrar palavra-passe");
});

document.querySelector("#forgotPassword").addEventListener("click", () => {
  document.querySelector("#loginMessage").textContent = "A recuperação de conta será activada com o servidor.";
});

document.querySelector("#googleLogin").addEventListener("click", () => {
  document.querySelector("#loginMessage").textContent = "A integração com Google será activada com autenticação segura.";
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const message = document.querySelector("#loginMessage");
  const email = document.querySelector("#loginEmail").value.trim().toLowerCase();
  const accounts = JSON.parse(localStorage.getItem("kambamart-accounts") || "[]");

  if (creatingAccount) {
    if (accounts.some(account => account.email === email)) {
      message.textContent = "Já existe uma conta demonstrativa com este email.";
      return;
    }
    accounts.push({
      email,
      name: document.querySelector("#loginName").value.trim(),
      role: document.querySelector("#accountType").value
    });
    localStorage.setItem("kambamart-accounts", JSON.stringify(accounts));
    setLoginMode(false);
    document.querySelector("#loginEmail").value = email;
    message.textContent = "Conta demonstrativa criada. Entre para continuar.";
    return;
  }

  const account = accounts.find(savedAccount => savedAccount.email === email);
  if (!account) {
    message.textContent = "Conta não encontrada. Crie uma conta para continuar.";
    return;
  }
  const session = { email, role: account.role };
  localStorage.removeItem("kambamart-session");
  sessionStorage.removeItem("kambamart-session");
  const storage = document.querySelector('[name="remember"]').checked ? localStorage : sessionStorage;
  storage.setItem("kambamart-session", JSON.stringify(session));
  message.textContent = account.role === "seller"
    ? "Sessão demonstrativa de vendedor iniciada."
    : "Sessão demonstrativa iniciada como cliente. Gestão só está disponível para vendedores.";
  setTimeout(() => {
    window.location.assign(account.role === "seller" ? "gestao.html" : "index.html");
  }, 700);
});
