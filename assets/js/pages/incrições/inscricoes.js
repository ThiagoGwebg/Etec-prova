let usuarios = getData("usuarios");

const select = document.getElementById("usuarios");
const select2 = document.getElementById("eventos")

function render() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  usuarios.forEach((u, i) => {
    lista.innerHTML += `
      <div>
        ${u.nome} - ${u.email}
        <button onclick="remover(${i})">X</button>
      </div>
    `;
  });
}
select.innerHTML = "";

usuarios.forEach(u => {
  select.innerHTML += `
    <option value="${u.nome}">
      ${u.nome} - ${u.email}
    </option>
  `;
});

usuarios.forEach(u => {
  select2.innerHTML += `
    <option value="${u.titulo}">
      ${u.titulo} - ${u.data}
    </option>
  `;
})

function remover(i) {
  usuarios.splice(i, 1);
  saveData("usuarios", usuarios);
  render();
}

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("usuarios").value;
  const email = document.getElementById("eventos").value;

  usuarios.push({ nome, email });
  saveData("usuarios", usuarios);

  e.target.reset();
  render();
});

render();

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}