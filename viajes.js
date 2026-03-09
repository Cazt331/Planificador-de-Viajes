// viajes.js - Módulo de lógica de datos
const destinos = [];

// Función para calcular el costo del viaje
export const calcularCosto = (destino, transporte, personas) => {
  let costoBase = 0;

  // Cambie switch para mayor legibilidad en lugar de múltiples if/else se ve mejor jajaja
  switch (destino) {
    case "Paris":
      costoBase = 500;
      break;
    case "Londres":
      costoBase = 400;
      break;
    case "New York":
      costoBase = 600;
      break;
    case "Tokyo":
      costoBase = 800;
      break;
    default:
      costoBase = 0;
  }

  // Costo adicional por tipo de transporte
  if (transporte === "Avión") costoBase += 200;
  else if (transporte === "Tren") costoBase += 100;
  else if (transporte === "Autobús") costoBase += 50;

  let costoTotal = costoBase * personas;

  // Lógica extendida: 10% de descuento para grupos de 3 o más
  if (personas >= 3) {
    costoTotal *= 0.9;
  }

  return costoTotal;
};

// Función para registrar un destino de viaje
export const registrarDestino = (destino, fecha, transporte, personas) => {
  const nuevoViaje = {
    destino,
    fecha,
    transporte,
    personas,
    costo: calcularCosto(destino, transporte, personas),
  };

  destinos.push(nuevoViaje);
};

export const obtenerItinerario = () => destinos;
