// Array para almacenar los amigos
let amigos = [];

// Función para agregar amigos
function agregarAmigo() {
  let input = document.getElementById("amigo");

  if (!input) {
    alert("Error: no se encontró el campo de entrada.");
    return;
  }

  let nombre = input.value.trim();

  // Validación de nombre vacío
  if (nombre === "") {
    alert("Por favor, inserte un nombre válido.");
    return;
  }

  // Validación de nombres repetidos
  if (amigos.includes(nombre)) {
    alert("Este nombre ya está en la lista.");
    return;
  }

  // Agregar al array
  amigos.push(nombre);

  // Mostrar en la lista
  let lista = document.getElementById("listaAmigos");
  if (!lista) {
    alert("Error: no se encontró la lista de amigos.");
    return;
  }

  let item = document.createElement("li");
  item.textContent = nombre;
  lista.appendChild(item);

  // Limpiar campo de entrada
  input.value = "";
}

// Función para sortear un amigo
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agregue al menos un amigo antes de sortear.");
    return;
  }

  let indiceGanador = Math.floor(Math.random() * amigos.length);
  let ganador = amigos[indiceGanador];

  // Mostrar el resultado
  let resultado = document.getElementById("resultado");
  if (!resultado) {
    alert("Error: no se encontró el contenedor de resultados.");
    return;
  }

  resultado.innerHTML = ""; // limpiar resultados anteriores
  let item = document.createElement("li");
  item.textContent = `El ganador es: ${ganador}`;
  resultado.appendChild(item);
}

// Función para limpiar la lista de amigos y resultados
function limpiarLista() {
  amigos = [];

  let lista = document.getElementById("listaAmigos");
  if (lista) lista.innerHTML = "";

  let resultado = document.getElementById("resultado");
  if (resultado) resultado.innerHTML = "";
}