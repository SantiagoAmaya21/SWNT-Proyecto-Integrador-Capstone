# Master Prompt – EcoTrack AI MVP

## Visión del producto

**EcoTrack AI** es el MVP de una aplicación web para que pequeños negocios calculen su huella de carbono de forma simplificada. Los dueños no tienen tiempo para formularios largos; quieren describir sus actividades en lenguaje natural (por ejemplo: *"Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de luz"*) y recibir un análisis inmediato.

---

## Master Prompt (texto para la IA de desarrollo)

```
Contexto: Startup "EcoTrack AI". Necesitamos un MVP web para calcular la huella de carbono de pequeños negocios.

Requisitos funcionales:
- Interfaz tipo chat o formulario inteligente donde el usuario escribe en lenguaje natural sus actividades del día (electricidad en kWh, número de vehículos, combustible, papel, etc.).
- Al enviar el mensaje, la aplicación debe analizar el texto (con IA real o simulada) para extraer: consumo eléctrico (kWh), cantidad de vehículos, litros de combustible, uso de papel (resmas).
- Con esos datos, calcular la huella de carbono en kg CO2e usando factores de emisión estándar y mostrar un desglose claro (electricidad, vehículos, combustible, papel) y un total.
- La experiencia debe ser inmediata: sin pasos extra ni formularios largos.

Requisitos técnicos:
- Frontend moderno (React + Vite o similar), responsive.
- Lógica de extracción de datos: puede ser un parser por patrones/regex en español e inglés para el MVP, con posibilidad de conectar después una API de IA (p. ej. OpenAI) si se dispone de API key.
- Cálculo de CO2e con factores de emisión documentados (electricidad ~0.35 kg/kWh, vehículos por km estimado, combustible ~2.31 kg/L, papel por resma).
- Sin backend obligatorio para el MVP: todo puede ser cliente; la "IA" puede ser simulada con reglas.

Requisitos de diseño (Vibe):
- Estética minimalista, limpia, profesional.
- Paleta en tonos verdes (eco/sostenibilidad): verdes suaves para fondos, verdes más oscuros para acentos y botones.
- Tipografía legible (sans-serif moderna).
- Interfaz tipo chat: burbujas de usuario/asistente, input fijo abajo, sugerencias de ejemplo para el primer uso.
- Accesible y usable en móvil.

Entregables esperados:
- Código fuente en un repositorio (p. ej. GitHub).
- README con instrucciones de instalación y ejecución.
- Documentación breve: Master Prompt (este documento) y Bitácora del proceso (prompts usados, iteraciones, debugging con IA).
```

---

## Personalidad y flujo de la aplicación

- **Personalidad**: Asistente cercano y profesional que “entiende” lo que el usuario escribe y responde con un análisis concreto (huella en kg CO2e y desglose), sin jerga innecesaria.
- **Flujo**: Usuario escribe → sistema analiza el texto → extrae datos → calcula CO2e → muestra resultado en la misma conversación. Puede repetir el flujo cuantas veces quiera (varios “días” o descripciones).
- **Tono**: Mensajes cortos, en español, con opción de sugerencias de ejemplo para guiar el primer uso.

Este Master Prompt puede usarse en Cursor, Bolt.new, Replit Agent o herramientas similares para generar y refinar el MVP de forma iterativa (Vibe Coding).
