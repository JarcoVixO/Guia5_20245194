// Generamos un número aleatorio entre 1 y 25
const numeroAleatorio = Math.floor(Math.random() * 25) + 1;

// Establecemos el número máximo de intentos
const numeroIntentos = 3;

// Variable para contar los intentos
let intentos = 1;

function generarNumeroAleatorio() {
  // Referencia al párrafo del HTML
  const parrafo = document.querySelector("#idParrafo");
  let mensaje = "";

  // Mientras queden intentos disponibles
  if (intentos <= numeroIntentos) {
    // Pedimos al usuario que ingrese un número
    let numero = parseInt(
      prompt(`¿Qué número crees que se generó? (Intento ${intentos} de ${numeroIntentos}):`)
    );

    // Validamos si el número ingresado es válido
    if (isNaN(numero) || numero < 1 || numero > 25) {
      mensaje = "Debes ingresar un número válido entre 1 y 25.";
      parrafo.style.color = "orange";
    } 
    // Si acierta
    else if (numero === numeroAleatorio) {
      mensaje = `Has adivinado el número oculto (${numeroAleatorio}) en el intento ${intentos}.`;
      parrafo.style.color = "green";
      intentos = numeroIntentos + 1; // termina el juego
    } 
    // Si falla pero aún le quedan intentos
    else if (intentos < numeroIntentos) {
      if (numero < numeroAleatorio) {
        mensaje = `El número que buscas es más alto. Te quedan ${numeroIntentos - intentos} intento(s).`;
      } else {
        mensaje = `El número que buscas es más bajo. Te quedan ${numeroIntentos - intentos} intento(s).`;
      }
      parrafo.style.color = "red";
      intentos++;
    } 
    // Si se acabaron los intentos
    else {
      mensaje = `Se han agotado tus intentos. El número oculto era ${numeroAleatorio}. Refresca la página para volver a jugar.`;
      parrafo.style.color = "gray";
      intentos++;
    }
  }

  // Mostramos el resultado
  parrafo.innerHTML = mensaje;
}
