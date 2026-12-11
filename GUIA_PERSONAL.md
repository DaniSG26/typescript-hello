# 🎬 GUÍA RÁPIDA: Sistema de Reserva de Asientos

## Inicio Rápido

Desde la terminal:
```bash
npm run console
```

## 🎮 Menú Principal

Selecciona una opción ingresando el número y presionando Enter.

## 1️⃣ Ver estado de la sala

**¿Cuándo usar?**
- Para ver qué asientos están ocupados
- Para verificar disponibilidad general

**Qué verás:**
```
📽️  ESTADO DE LA SALA:
    0 1 2 3 4 5 6 7 8 9
0  |X X L L L L L L L L 
1  |L L L L L L L L L L 
2  |L L L L L L L L L L 
...
```

- **X** = Asiento ocupado
- **L** = Asiento libre
- **Números** = Fila (vertical) y Columna (horizontal)

---

## 2️⃣ Reservar un asiento

**¿Cuándo usar?**
- Cuando un cliente quiere comprar una entrada
- Cuando necesitas reservar un asiento específico

**Pasos:**
1. Selecciona opción **2**
2. Ingresa el número de fila (0-7)
3. Ingresa el número de columna (0-9)
4. Presiona Enter

**Ejemplo:**
```
📍 RESERVAR UN ASIENTO
Ingresa el número de fila (0-7): 3
Ingresa el número de columna (0-9): 5
✅ Asiento [3,5] reservado exitosamente.
```

**Posibles resultados:**
- ✅ Reserva confirmada
- ❌ Asiento ya ocupado
- ❌ Fila o columna inválida

---

## 3️⃣ Buscar dos asientos contiguos

**¿Cuándo usar?**
- Cuando una pareja quiere sentarse junta
- Cuando un cliente pregunta "¿hay asientos juntos?"

**Pasos:**
1. Selecciona opción **3**
2. El sistema busca automáticamente

**Resultado:**
```
🔍 BÚSQUEDA DE ASIENTOS CONTIGUOS
✅ Asientos adyacentes encontrados en fila 2: columnas 4 y 5.
💡 Sugerencia: Puedes reservar [2,4] y [2,5]
```

**Si no hay pares disponibles:**
```
❌ No hay asientos contiguos disponibles.
```

---

## 4️⃣ Ver estadísticas

**¿Cuándo usar?**
- Para saber cuántos asientos quedan disponibles
- Para conocer el porcentaje de ocupación
- Informe rápido de la sala

**Qué verás:**
```
📊 ESTADÍSTICAS DE LA SALA
Asientos ocupados: 25
Asientos disponibles: 55
Total de asientos: 80
Ocupación: 31.3%
```

---

## 5️⃣ Salir

Cierra el programa.

---

## 📍 COORDENADAS: Cómo identificar asientos

### Sistema de Referencia

- **FILAS:** 0, 1, 2, 3, 4, 5, 6, 7 (de arriba a abajo, como en un cine real)
- **COLUMNAS:** 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 (de izquierda a derecha)

### Ejemplo de asiento

El asiento **[3, 5]** significa:
- Fila 3 (tercera fila desde la pantalla)
- Columna 5 (sexta asiento desde la izquierda)

```
Fila 3:  L L L L L [X] L L L L 
         0 1 2 3 4 5 6 7 8 9
              Columna 5
```

---

## ⚠️ Reglas Importantes

| Regla | Detalles |
|-------|----------|
| **Filas válidas** | 0-7 (8 filas total) |
| **Columnas válidas** | 0-9 (10 asientos por fila) |
| **Asiento ocupado** | No puedes reservar uno ya reservado |
| **Entrada inválida** | Solo números; debes usar valores en rango |

---

## 💡 Tips para el Personal

✅ **Antes de reservar:** Siempre muestra el estado actual al cliente

✅ **Para parejas:** Usa opción 3 para encontrar dos asientos juntos automáticamente

✅ **Control rápido:** Usa opción 4 para saber si hay mucho espacio disponible

✅ **Verificar reserva:** Después de reservar, usa opción 1 para confirmar visualmente

✅ **Si se equivoca:** No hay problema, el programa pedirá fila y columna de nuevo

---

## 🎯 Flujo Típico de Venta

```
1. Cliente entra: "¿Hay dos asientos juntos?"
   → Opción 3: Buscar asientos contiguos

2. Sistema encuentra: Fila 2, columnas 4-5
   → Ofrece al cliente

3. Cliente acepta
   → Opción 2: Reservar [2,4]
   → Opción 2: Reservar [2,5]

4. Verificar
   → Opción 1: Ver estado (confirmar X en esos asientos)

5. Listo
   → Vende las entradas
```

---

## 🆘 Si algo falla

| Problema | Solución |
|----------|----------|
| "Número inválido" | Ingresa solo números entre los rangos permitidos |
| "Asiento ya ocupado" | El asiento ya fue vendido, elige otro |
| "Fila o columna inválida" | Verifica que fila sea 0-7 y columna 0-9 |
| Pantalla confusa | Presiona Enter para limpiar y vuelve al menú |

---

## 📞 Resumen Rápido

| Necesidad | Opción |
|-----------|--------|
| Ver sala | **1** |
| Vender entrada | **2** |
| Parejas | **3** |
| Informe | **4** |
| Terminar | **5** |

---

**¡Listo! Ahora estás preparado para usar el sistema. 🎬**

¿Preguntas? Contacta al equipo de TI.
