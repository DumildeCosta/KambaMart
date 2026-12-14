function readSession() {
  const savedSession = localStorage.getItem("kambamart-session") || sessionStorage.getItem("kambamart-session");
  return savedSession ? JSON.parse(savedSession) : null;
}

function updateSiteAccount() {
  const session = readSession();
  const isSeller = session && session.role === "seller";

  document.querySelectorAll("[data-seller-link]").forEach(link => {
    link.hidden = !isSeller;
  });
  document.querySelectorAll("[data-login-link]").forEach(link => {
    link.textContent = session ? (isSeller ? "Vendedor" : "Minha conta") : "Entrar";
  });
  document.querySelectorAll("[data-logout]").forEach(button => {
    button.hidden = !session;
  });
}

document.querySelectorAll("[data-logout]").forEach(button => {
  button.addEventListener("click", () => {
    localStorage.removeItem("kambamart-session");
    sessionStorage.removeItem("kambamart-session");
    window.location.assign("index.html");
  });
});

document.querySelectorAll("#year").forEach(year => {
  year.textContent = new Date().getFullYear();
});
window.addEventListener("storage", updateSiteAccount);
updateSiteAccount();
