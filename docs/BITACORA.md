# Bitácora del Proyecto – EcoTrack AI MVP

## Resumen del proyecto

MVP web para **EcoTrack AI**: aplicación que permite a pequeños negocios calcular su huella de carbono describiendo sus actividades en lenguaje natural en una interfaz tipo chat. El análisis se realiza mediante procesamiento de texto (parser con reglas/IA) y el cálculo con factores de emisión estándar.

---

## 1. Prompts principales utilizados

### Definición inicial (Master Prompt)

Se redactó un **Master Prompt** que incluye:

- Contexto: startup EcoTrack AI, necesidad de MVP sin formularios complejos.
- Requisitos funcionales: chat/form inteligente, extracción de datos de texto (kWh, vehículos, combustible, papel), cálculo de CO2e y desglose.
- Requisitos técnicos: React + Vite, parser en español/inglés con opción de API de IA, factores de emisión documentados.
- Requisitos de diseño: minimalista, tonos verdes, tipografía clara, interfaz tipo chat.

Este prompt se usó como referencia para generar la estructura del proyecto y los primeros componentes.

### Refinamiento de diseño

- *"Diseño minimalista y en tonos verdes para una app de huella de carbono."*  
  → Se definió paleta `eco` y `sage` en Tailwind, fondos suaves y botones en verde.

- *"Interfaz tipo chat: burbujas de usuario y asistente, input abajo, sugerencias de ejemplo."*  
  → Se implementaron `ChatMessage`, `CarbonResult` y `SuggestionChips` con el flujo descrito.

### Lógica de negocio

- *"Extraer del texto: kWh, número de vehículos (camionetas, furgonetas), litros de combustible, resmas de papel; en español e inglés."*  
  → Se creó `aiTextParser.js` con patrones regex y keywords para cada tipo de dato.

- *"Calcular huella de carbono con factores estándar (electricidad, vehículos por km, combustible, papel)."*  
  → Se implementó `carbonCalculations.js` con constantes documentadas y función que devuelve total y desglose.

---

## 2. Funcionalidad de IA implementada

### Opción 1: Parser local (simulado)

- **Ubicación**: `src/lib/aiTextParser.js`
- **Comportamiento**: Analiza el texto con expresiones regulares y palabras clave en español e inglés para detectar:
  - **Electricidad**: números seguidos de "kWh", "kilovatios", o frases como "gastamos X de luz".
  - **Vehículos**: "X camionetas", "X furgonetas", "X delivery vans", "X coches", etc.
  - **Combustible**: "X litros de gasolina/diesel".
  - **Papel**: "X resmas de papel".
- **Ventaja**: Funciona sin API key y sin coste; adecuado para MVP y demo.

### Opción 2: API de OpenAI (opcional)

- En el mismo módulo existe `parseWithAI(text)` que, si está definida la variable de entorno `VITE_OPENAI_API_KEY`, llama a la API de OpenAI para extraer los mismos campos (electricity_kwh, vehicles_count, fuel_liters, paper_resmas) desde el texto libre.
- Si la API falla o no hay key, la aplicación usa automáticamente el parser local.

La integración de “IA” (ya sea la simulación con parser o la API real) resuelve el problema del usuario: **no rellenar formularios**, sino **escribir en lenguaje natural** y obtener un análisis inmediato.

---

## 3. Iteración y capturas

Durante el desarrollo se iteró en:

1. **Estructura**: Creación de proyecto Vite + React + Tailwind desde cero.
2. **Componentes**: Header, lista de mensajes, burbujas de chat, tarjeta de resultado de huella (total + desglose), chips de sugerencias.
3. **Estilo**: Aplicación de paleta verde, bordes redondeados, sombras suaves y tipografías DM Sans / Outfit.
4. **Lógica**: Conexión del input → parser (o API) → cálculo → estado de mensajes y visualización del resultado.

*(En un entregable con PDF se pueden añadir capturas de pantalla del navegador mostrando: pantalla inicial con sugerencias, ejemplo de mensaje del usuario, respuesta del asistente con el resultado de huella de carbono.)*

---

## 4. Resolución de problemas (debugging con IA)

### Desafío documentado: Parser no detectaba “200kWh” (sin espacio)

- **Problema**: Frases como "200kWh" no extraían el número porque el patrón esperaba un espacio entre número y "kWh".
- **Solución con IA**: Se describió el problema en lenguaje natural: *"El parser no reconoce cuando el usuario escribe 200kWh sin espacio entre el número y kWh."*  
  La IA sugirió ampliar la regex para aceptar tanto "200 kWh" como "200kWh" (opcional `\s*`). Se actualizó el patrón en `aiTextParser.js` y se verificó con ejemplos.
- **Conclusión**: No fue necesario escribir la regex a mano; la descripción del fallo y del comportamiento deseado bastó para obtener la corrección (Vibe Coding / debugging guiado por IA).

---

## 5. Cómo la Vibe Coding aceleró el desarrollo

- **Visión primero**: El Master Prompt fijó funcionalidad, técnica y estética en un solo bloque, evitando idas y vueltas.
- **Menos sintaxis manual**: La generación de componentes React, estilos Tailwind y lógica de parser/cálculo se hizo mediante prompts; el desarrollador dirigió el “qué” y la IA propuso el “cómo”.
- **Refinamiento en lenguaje natural**: Cambios como “más minimalista” o “tonos verdes” se aplicaron sin tocar CSS a mano en detalle.
- **Debugging conversacional**: El error del parser con "200kWh" se resolvió describiendo el caso y pidiendo el ajuste, en lugar de depurar línea por línea.

En comparación con un desarrollo tradicional, se redujo el tiempo en diseño de UI, escritura de patrones de texto y ajustes de estilo, manteniendo el control sobre la arquitectura y los criterios de negocio.

---

## 6. Enlaces y entregables

- **Repositorio**: https://github.com/SantiagoAmaya21/SWNT-Proyecto-Integrador-Capstone
- **Despliegue**: Se puede desplegar en Vercel/Netlify con `npm run build` y sirviendo la carpeta `dist`.
- **Documentación**: Este archivo (Bitácora), `docs/MASTER_PROMPT.md` y `README.md` en la raíz del proyecto.
- **Video demo (opcional)**: [Enlace al video de máximo 2 minutos mostrando la app y el flujo de trabajo].
