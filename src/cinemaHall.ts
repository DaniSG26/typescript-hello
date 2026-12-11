/**
 * Sistema de Reserva de Asientos del Cine
 * Gestiona una sala de 8 filas x 10 columnas
 */

type SeatMatrix = number[][];

/**
 * Inicializa la sala de cine con todos los asientos disponibles (0)
 * @returns SeatMatrix Una matriz de 8x10 con todos los valores en 0
 */
function initializeHall(): SeatMatrix {
  const hall: SeatMatrix = [];
  for (let i = 0; i < 8; i++) {
    hall[i] = new Array(10).fill(0);
  }
  return hall;
}

/**
 * Muestra el estado actual de la sala en la consola
 * X = asiento ocupado, L = asiento libre
 * Incluye números de fila (0-7) y columna (0-9) para fácil identificación
 * @param matrix La matriz de asientos a mostrar
 */
function displayHall(matrix: SeatMatrix): void {
  console.log("\n📽️  ESTADO DE LA SALA:");
  console.log("    0 1 2 3 4 5 6 7 8 9");
  console.log("    " + "─".repeat(19));

  for (let i = 0; i < matrix.length; i++) {
    let row = `${i}  |`;
    for (let j = 0; j < matrix[i].length; j++) {
      row += (matrix[i][j] === 0 ? "L" : "X") + " ";
    }
    console.log(row);
  }
  console.log("    " + "─".repeat(19) + "\n");
}

/**
 * Reserva un asiento específico en la sala
 * @param matrix La matriz de asientos
 * @param row Número de fila (0-7)
 * @param col Número de columna (0-9)
 * @returns Objeto con success (booleano) y message (string)
 */
function reserveSeat(
  matrix: SeatMatrix,
  row: number,
  col: number
): { success: boolean; message: string } {
  // Validar rangos
  if (row < 0 || row > 7 || col < 0 || col > 9) {
    return {
      success: false,
      message: `❌ Fila ${row} o columna ${col} inválida. Usa filas 0-7 y columnas 0-9.`,
    };
  }

  // Validar que el asiento esté disponible
  if (matrix[row][col] === 1) {
    return {
      success: false,
      message: `❌ El asiento [${row},${col}] ya está ocupado.`,
    };
  }

  // Reservar el asiento
  matrix[row][col] = 1;
  return {
    success: true,
    message: `✅ Asiento [${row},${col}] reservado exitosamente.`,
  };
}

/**
 * Cuenta el total de asientos ocupados y disponibles en la sala
 * @param matrix La matriz de asientos
 * @returns Objeto con occupied y available
 */
function countSeats(matrix: SeatMatrix): { occupied: number; available: number } {
  let occupied = 0;
  let available = 0;

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 1) {
        occupied++;
      } else {
        available++;
      }
    }
  }

  return { occupied, available };
}

/**
 * Busca el primer par de asientos libres contiguos (lado a lado) en la sala
 * Recorre de arriba a abajo y de izquierda a derecha
 * @param matrix La matriz de asientos
 * @returns Objeto con found (booleano), row, col1, col2 y message (string)
 */
function findTwoAdjacentSeats(matrix: SeatMatrix): {
  found: boolean;
  row?: number;
  col1?: number;
  col2?: number;
  message: string;
} {
  // Recorrer de fila 0 a 7
  for (let i = 0; i < matrix.length; i++) {
    // Recorrer de columna 0 a 8 (porque necesitamos col y col+1)
    for (let j = 0; j < matrix[i].length - 1; j++) {
      // Verificar si ambos asientos están disponibles
      if (matrix[i][j] === 0 && matrix[i][j + 1] === 0) {
        return {
          found: true,
          row: i,
          col1: j,
          col2: j + 1,
          message: `✅ Asientos adyacentes encontrados en fila ${i}: columnas ${j} y ${j + 1}.`,
        };
      }
    }
  }

  // Si no se encuentran asientos contiguos
  return {
    found: false,
    message: "❌ No hay asientos contiguos disponibles.",
  };
}

export { SeatMatrix, initializeHall, displayHall, reserveSeat, countSeats, findTwoAdjacentSeats };
