/**
 * Script de pruebas automatizadas para validar el sistema
 * Prueba los 4 escenarios especificados en el plan
 */

import {
  SeatMatrix,
  initializeHall,
  displayHall,
  reserveSeat,
  countSeats,
  findTwoAdjacentSeats,
} from "./cinemaHall";

console.log("╔════════════════════════════════════════╗");
console.log("║     🧪 PRUEBAS DEL SISTEMA DE CINE    ║");
console.log("╚════════════════════════════════════════╝\n");

// ESCENARIO 1: Sala Vacía
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("ESCENARIO 1: Sala Vacía");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const hall1 = initializeHall();
displayHall(hall1);

const stats1 = countSeats(hall1);
console.log(`📊 Estadísticas: ${stats1.occupied} ocupados, ${stats1.available} disponibles`);

const adjacent1 = findTwoAdjacentSeats(hall1);
console.log(`${adjacent1.message}`);
console.log("✅ Escenario 1 completado\n");

// ESCENARIO 2: Sala Parcialmente Ocupada
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("ESCENARIO 2: Sala Parcialmente Ocupada");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const hall2 = initializeHall();

// Reservar algunos asientos
const reservations = [
  { row: 0, col: 0 },
  { row: 0, col: 1 },
  { row: 3, col: 5 },
  { row: 2, col: 8 },
  { row: 7, col: 3 },
];

console.log("Realizando reservas...");
for (const res of reservations) {
  const result = reserveSeat(hall2, res.row, res.col);
  console.log(result.message);
}

displayHall(hall2);

const stats2 = countSeats(hall2);
console.log(
  `📊 Estadísticas: ${stats2.occupied} ocupados, ${stats2.available} disponibles`
);

const adjacent2 = findTwoAdjacentSeats(hall2);
console.log(`${adjacent2.message}`);
console.log("✅ Escenario 2 completado\n");

// ESCENARIO 3: Sala Casi Llena (solo asientos individuales)
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("ESCENARIO 3: Sala Casi Llena (solo individuales)");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const hall3 = initializeHall();

console.log("Reservando patrón: columnas 0, 2, 4, 6, 8 en cada fila...");
for (let i = 0; i < 8; i++) {
  for (const col of [0, 2, 4, 6, 8]) {
    reserveSeat(hall3, i, col);
  }
}

displayHall(hall3);

const stats3 = countSeats(hall3);
console.log(
  `📊 Estadísticas: ${stats3.occupied} ocupados, ${stats3.available} disponibles`
);

const adjacent3 = findTwoAdjacentSeats(hall3);
console.log(`${adjacent3.message}`);
console.log("✅ Escenario 3 completado\n");

// ESCENARIO 4: Sala Completamente Llena
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("ESCENARIO 4: Sala Completamente Llena");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const hall4 = initializeHall();

console.log("Reservando todos los 80 asientos...");
let reservedCount = 0;
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 10; j++) {
    reserveSeat(hall4, i, j);
    reservedCount++;
  }
}
console.log(`✅ ${reservedCount} asientos reservados\n`);

displayHall(hall4);

const stats4 = countSeats(hall4);
console.log(
  `📊 Estadísticas: ${stats4.occupied} ocupados, ${stats4.available} disponibles`
);

// Intentar reservar un asiento más
console.log("\nIntentando reservar un asiento más en sala llena...");
const tryReserve = reserveSeat(hall4, 0, 0);
console.log(tryReserve.message);

const adjacent4 = findTwoAdjacentSeats(hall4);
console.log(`${adjacent4.message}`);
console.log("✅ Escenario 4 completado\n");

// VALIDACIÓN DE ENTRADA
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("VALIDACIÓN: Entrada Inválida");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const hall5 = initializeHall();

console.log("Intentando reservar fila -1:");
const invalid1 = reserveSeat(hall5, -1, 5);
console.log(invalid1.message);

console.log("\nIntentando reservar columna 15:");
const invalid2 = reserveSeat(hall5, 3, 15);
console.log(invalid2.message);

console.log("\nIntentando reservar asiento ya ocupado:");
reserveSeat(hall5, 2, 2);
const invalid3 = reserveSeat(hall5, 2, 2);
console.log(invalid3.message);

console.log("\n✅ Validación completada\n");

console.log("╔════════════════════════════════════════╗");
console.log("║    ✅ TODAS LAS PRUEBAS COMPLETADAS   ║");
console.log("╚════════════════════════════════════════╝\n");
