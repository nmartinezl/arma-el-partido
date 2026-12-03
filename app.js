const jugadores = [
  { nombre: "juan", nivel: 4 },
  { nombre: "pedro", nivel: 6 },
  { nombre: "pablo", nivel: 5 },
  { nombre: "paco", nivel: 1 },
];

function contarJugadores(listajug) {
  return listajug.length;
}

console.log(contarJugadores(jugadores));

function nombres(lista) {
  return lista.map((jugador) => jugador.nombre);
}

console.log(nombres(jugadores));

function avanzados(lista) {
  const resultado = [];
  for (const jugador of lista) {
    // TODO: si el nivel del jugador es 5 o más, agregalo a resultado (push)
  }
  return resultado;
}

console.log(avanzados(jugadores));

function avanzados(lista) {
  console.log("lista vale:", lista);

  const resultado = [];
  for (const jugador of lista) {
    if (jugador.nivel >= 5) {
      resultado.push(jugador);
    }
  }
  return resultado;
}

console.log("avanzados:", avanzados(jugadores));

function existeJugador(lista, nombreBuscado) {
  for (const jugador of lista) {
    if (jugador.nombre === nombreBuscado) {
      return true;
    }
  }
  return false;
}

console.log(existeJugador(jugadores, "pablo")); // true
console.log(existeJugador(jugadores, "carlos")); // false
