/**
 * Menú interactivo para el Sistema de Reserva de Asientos del Cine
 * Permite al personal del cine gestionar las reservas de forma sencilla
 */

import prompt from "prompt-sync";
import {
  SeatMatrix,
  initializeHall,
  displayHall,
  reserveSeat,
  countSeats,
  findTwoAdjacentSeats,
} from "./cinemaHall";

const input = prompt();

function showMenu(): void {
  console.clear();
  console.log("╔════════════════════════════════════════╗");
  console.log("║   🎬 SISTEMA DE RESERVA DE ASIENTOS   ║");
  console.log("║        CINE INDEPENDIENTE LOCAL        ║");
  console.log("╚════════════════════════════════════════╝\n");
  console.log("1. Ver estado de la sala");
  console.log("2. Reservar un asiento");
  console.log("3. Buscar dos asientos contiguos");
  console.log("4. Ver estadísticas");
  console.log("5. Salir\n");
}

function getMenuOption(): string {
  return input("Selecciona una opción (1-5): ");
}

function optionViewHall(matrix: SeatMatrix): void {
  displayHall(matrix);
  input("Presiona Enter para volver al menú...");
}

function optionReserveSeat(matrix: SeatMatrix): void {
  console.log("\n📍 RESERVAR UN ASIENTO");
  const rowStr = input("Ingresa el número de fila (0-7): ");
  const colStr = input("Ingresa el número de columna (0-9): ");

  // Validar que sean números
  const row = parseInt(rowStr, 10);
  const col = parseInt(colStr, 10);

  if (isNaN(row) || isNaN(col)) {
    console.log("❌ Error: Debes ingresar números válidos.");
    input("Presiona Enter para volver al menú...");
    return;
  }

  const result = reserveSeat(matrix, row, col);
  console.log(result.message);
  input("Presiona Enter para volver al menú...");
}

function optionFindAdjacent(matrix: SeatMatrix): void {
  console.log("\n🔍 BÚSQUEDA DE ASIENTOS CONTIGUOS");
  const result = findTwoAdjacentSeats(matrix);
  console.log(result.message);

  if (result.found) {
    console.log(
      `💡 Sugerencia: Puedes reservar [${result.row},${result.col1}] y [${result.row},${result.col2}]`
    );
  }

  input("Presiona Enter para volver al menú...");
}

function optionStatistics(matrix: SeatMatrix): void {
  console.log("\n📊 ESTADÍSTICAS DE LA SALA");
  const stats = countSeats(matrix);
  const total = stats.occupied + stats.available;
  const occupancyPercentage = ((stats.occupied / total) * 100).toFixed(1);

  console.log(`Asientos ocupados: ${stats.occupied}`);
  console.log(`Asientos disponibles: ${stats.available}`);
  console.log(`Total de asientos: ${total}`);
  console.log(`Ocupación: ${occupancyPercentage}%\n`);

  input("Presiona Enter para volver al menú...");
}

function main(): void {
  const hall: SeatMatrix = initializeHall();

  let running = true;

  while (running) {
    showMenu();
    const option = getMenuOption();

    switch (option) {
      case "1":
        optionViewHall(hall);
        break;
      case "2":
        optionReserveSeat(hall);
        break;
      case "3":
        optionFindAdjacent(hall);
        break;
      case "4":
        optionStatistics(hall);
        break;
      case "5":
        console.log("\n👋 ¡Gracias por usar el sistema! Hasta pronto.\n");
        running = false;
        break;
      default:
        console.log(
          '❌ Opción no válida. Por favor, selecciona una opción entre 1 y 5.'
        );
        input("Presiona Enter para intentar de nuevo...");
    }
  }
}

main();
