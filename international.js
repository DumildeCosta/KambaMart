const internationalForm = document.querySelector("#internationalForm");
const requestMessage = document.querySelector("#requestMessage");
const toast = document.querySelector("#toast");

internationalForm.addEventListener("submit", event => {
  event.preventDefault();
  requestMessage.textContent = "Solicitação preparada. Entraremos em contacto após enviar os dados à equipa.";
  toast.textContent = "Solicitação preparada";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
});
