// app.js - Módulo principal de interacción con la UI en modo oscuro
import { registrarDestino, obtenerItinerario } from "./viajes.js";

// Referencias a los elementos del DOM
const formulario = document.getElementById("formulario-viaje");
const listaItinerario = document.getElementById("lista-itinerario");

// Función para renderizar los viajes en la pantalla
const mostrarItinerario = () => {
  listaItinerario.innerHTML = "";

  const viajes = obtenerItinerario();

  if (viajes.length === 0) {
    listaItinerario.innerHTML = "<p>Aún no hay viajes registrados.</p>";
    return;
  }

  viajes.forEach((viaje) => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-viaje");

    tarjeta.innerHTML = `
            <h3>${viaje.destino}</h3>
            <p><strong>Fecha:</strong> ${viaje.fecha}</p>
            <p><strong>Transporte:</strong> ${viaje.transporte}</p>
            <p><strong>Personas:</strong> ${viaje.personas}</p>
            <p class="costo-destacado">Costo Total: $${viaje.costo.toFixed(2)}</p>
        `;

    listaItinerario.appendChild(tarjeta);
  });
};

// evento de envío del formulario
formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const destino = document.getElementById("destino").value;
  const fecha = document.getElementById("fecha").value;
  const transporte = document.getElementById("transporte").value;
  const personas = parseInt(document.getElementById("personas").value, 10);
  registrarDestino(destino, fecha, transporte, personas);

  // Limpiar formulario
  formulario.reset();
  mostrarItinerario();
});

mostrarItinerario();
