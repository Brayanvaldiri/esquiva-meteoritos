const juego = document.getElementById("juego");
const nave = document.getElementById("nave");
const puntajeSpan = document.getElementById("puntaje");
let puntaje = 0;
let juegoActivo = true;

// Movimiento de la nave con teclas
document.addEventListener("keydown", (e) => {
  const izquierda = nave.offsetLeft;
  if (e.key === "ArrowLeft" && izquierda > 0) {
    nave.style.left = `${izquierda - 20}px`;
  }
  if (e.key === "ArrowRight" && izquierda < 360) {
    nave.style.left = `${izquierda + 20}px`;
  }
});

// Crear meteoritos
function crearMeteorito() {
  if (!juegoActivo) return;
  const meteorito = document.createElement("div");
  meteorito.classList.add("meteorito");
  meteorito.style.left = `${Math.random() * 370}px`;
  juego.appendChild(meteorito);

  let posicion = 0;
  const intervalo = setInterval(() => {
    if (!juegoActivo) {
      clearInterval(intervalo);
      return;
    }

    posicion += 5;
    meteorito.style.top = `${posicion}px`;

    // Colisión
    const naveRect = nave.getBoundingClientRect();
    const meteoritoRect = meteorito.getBoundingClientRect();
    if (
      meteoritoRect.top < naveRect.bottom &&
      meteoritoRect.bottom > naveRect.top &&
      meteoritoRect.left < naveRect.right &&
      meteoritoRect.right > naveRect.left
    ) {
      juegoActivo = false;
      alert("💥 ¡Has sido golpeado! Puntaje final: " + puntaje);
      location.reload();
    }

    // Eliminar meteorito
    if (posicion > 600) {
      juego.removeChild(meteorito);
      puntaje++;
      puntajeSpan.textContent = puntaje;
      clearInterval(intervalo);
    }
  }, 50);
}

// Generar meteoritos cada segundo
setInterval(crearMeteorito, 1000);
