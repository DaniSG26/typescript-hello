# 🎬 Sistema de Reserva de Asientos del Cine

Un sistema de línea de comandos interactivo en TypeScript para gestionar reservas de asientos en una sala de cine independiente.

## 📋 Descripción

Este proyecto gestiona una sala de cine con 8 filas y 10 columnas (80 asientos totales). El personal del cine puede:

- ✅ Ver el estado actual de la sala
- ✅ Reservar asientos individuales
- ✅ Buscar pares de asientos contiguos para parejas
- ✅ Ver estadísticas de ocupación

## 🏗️ Estructura del Proyecto

```
src/
├── cinemaHall.ts    # Funciones principales del sistema
├── main.ts          # Menú interactivo (CLI)
└── tests.ts         # Suite de pruebas automatizadas
```

## 🚀 Cómo Usar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar el menú interactivo
```bash
npm run console
```

### 3. Ejecutar las pruebas automatizadas
```bash
npx tsx src/tests.ts
```

## 📋 Funcionalidades Principales

### Inicializar la sala (`initializeHall()`)
Crea una matriz de 8×10 con todos los asientos disponibles (valor 0).

### Mostrar estado (`displayHall()`)
Imprime la sala en la consola con:
- **L** = Asiento libre
- **X** = Asiento ocupado
- Números de fila (0-7) y columna (0-9) para identificación

Ejemplo:
```
📽️  ESTADO DE LA SALA:
    0 1 2 3 4 5 6 7 8 9
    ───────────────────
0  |L L L L L L L L L L 
1  |L L L L L L L L L L 
2  |L L L L L L L L L L 
3  |L L L L L L L L L L 
4  |L L L L L L L L L L 
5  |L L L L L L L L L L 
6  |L L L L L L L L L L 
7  |L L L L L L L L L L 
    ───────────────────
```

### Reservar asiento (`reserveSeat()`)
Reserva un asiento dado su fila y columna.

**Parámetros:**
- `matrix: SeatMatrix` - La matriz de asientos
- `row: number` - Número de fila (0-7)
- `col: number` - Número de columna (0-9)

**Retorna:** Objeto con `success` (booleano) y `message` (string)

**Validaciones:**
- Verifica que la fila esté entre 0-7
- Verifica que la columna esté entre 0-9
- Verifica que el asiento no esté ocupado

**Ejemplo de uso:**
```typescript
const result = reserveSeat(hall, 2, 5);
// ✅ Asiento [2,5] reservado exitosamente.
```

### Contar asientos (`countSeats()`)
Devuelve el número de asientos ocupados y disponibles.

**Retorna:** Objeto con estructura `{ occupied: number, available: number }`

**Ejemplo:**
```typescript
const stats = countSeats(hall);
// { occupied: 15, available: 65 }
```

### Buscar asientos contiguos (`findTwoAdjacentSeats()`)
Busca el primer par de asientos libres lado a lado en la misma fila.

**Recorrido:** De arriba a abajo (fila 0 → 7), de izquierda a derecha (col 0 → 8)

**Retorna:** Objeto con:
- `found: boolean` - Si se encontraron asientos
- `row?: number` - Número de fila (si se encuentran)
- `col1?: number` - Primera columna (si se encuentran)
- `col2?: number` - Segunda columna (si se encuentran)
- `message: string` - Mensaje descriptivo

**Ejemplo:**
```typescript
const result = findTwoAdjacentSeats(hall);
// { found: true, row: 0, col1: 2, col2: 3, message: "✅ Asientos adyacentes..." }
```

## 🎮 Menú Interactivo

Cuando ejecutas `npm run console`, aparece el siguiente menú:

```
╔════════════════════════════════════════╗
║   🎬 SISTEMA DE RESERVA DE ASIENTOS   ║
║        CINE INDEPENDIENTE LOCAL        ║
╚════════════════════════════════════════╝

1. Ver estado de la sala
2. Reservar un asiento
3. Buscar dos asientos contiguos
4. Ver estadísticas
5. Salir
```

### Opciones:

**1. Ver estado de la sala**
- Muestra la matriz actual de asientos
- Indica qué asientos están ocupados (X) y cuáles libres (L)

**2. Reservar un asiento**
- Solicita el número de fila (0-7)
- Solicita el número de columna (0-9)
- Realiza la reserva con validación
- Muestra resultado: éxito o error

**3. Buscar dos asientos contiguos**
- Busca automáticamente el primer par de asientos libres lado a lado
- Si los encuentra, sugiere sus posiciones
- Si no hay pares disponibles, lo indica claramente

**4. Ver estadísticas**
- Muestra cantidad de asientos ocupados
- Muestra cantidad de asientos disponibles
- Calcula el porcentaje de ocupación

**5. Salir**
- Cierra el programa

## 🧪 Escenarios de Prueba

El script `tests.ts` prueba 4 escenarios clave:

### Escenario 1: Sala Vacía
- ✅ Verifica que todos los asientos aparezcan como "L"
- ✅ Estadísticas: 0 ocupados, 80 disponibles
- ✅ Búsqueda de adyacentes: encuentra el primer par (0,0)-(0,1)

### Escenario 2: Sala Parcialmente Ocupada
- ✅ Reserva 5 asientos en diferentes posiciones
- ✅ Verifica que se muestren como "X"
- ✅ Búsqueda de adyacentes: encuentra primer par disponible

### Escenario 3: Sala Casi Llena
- ✅ Reserva patrón alternado (columnas 0, 2, 4, 6, 8)
- ✅ Estadísticas: 40 ocupados, 40 disponibles
- ✅ Búsqueda de adyacentes: "No hay asientos contiguos disponibles"

### Escenario 4: Sala Completamente Llena
- ✅ Reserva todos los 80 asientos
- ✅ Verifica que todos aparezcan como "X"
- ✅ Intenta reservar asiento ocupado: falla correctamente
- ✅ Búsqueda de adyacentes: "No hay asientos contiguos disponibles"

### Validación de Entrada
- ✅ Rechaza fila negativa o fuera de rango
- ✅ Rechaza columna fuera de rango
- ✅ Rechaza reserva de asiento ya ocupado

## 🔧 Tecnologías Utilizadas

- **TypeScript** 5.6.0
- **Node.js** con módulos ES
- **prompt-sync** para entrada interactiva
- **Vite** para desarrollo (incluido en el proyecto base)

## 📝 Notas Técnicas

- Los asientos se indexan desde **0** (filas 0-7, columnas 0-9)
- La matriz usa valores simples: `0` = libre, `1` = ocupado
- Las funciones modifican la matriz por referencia (mutabilidad)
- No hay persistencia en archivo (todo en memoria)
- El código está totalmente tipado con TypeScript strict mode

## ✅ Validación de Tipos

Para verificar que el código está correctamente tipado:

```bash
npm run typecheck
```

## 📄 Licencia

Proyecto educativo para 4Geeks Academy.

---

**¿Preguntas o sugerencias?** Contacta al equipo de desarrollo. 🎬
