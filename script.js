const mobile = document.getElementById("mobile");
const dropdown = document.querySelector("nav.desktop ul");
const cpfInput = document.getElementById("cpf");
const telefoneInput = document.getElementById("telefone");
const cepInput = document.getElementById("cep");

mobile.addEventListener("click", () => {
  dropdown.classList.toggle("active");
});

cpfInput.addEventListener("input", () => {
  cpfInput.value = cpfInput.value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
});

telefoneInput.addEventListener("input", () => {
  telefoneInput.value = telefoneInput.value
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d{5})(\d{4})$/, "$1-$2");
});

cepInput.addEventListener("input", () => {
  cepInput.value = cepInput.value
    .replace(/\D/g, "")
    .replace(/(\d{5})(\d{3})$/, "$1-$2");
});
