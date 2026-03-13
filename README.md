# EcoTrack AI – MVP

**Producto Mínimo Viable** para una aplicación web que ayuda a pequeños negocios a calcular su huella de carbono de forma simplificada. Los usuarios describen sus actividades en lenguaje natural (por ejemplo: *"Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de luz"*) y reciben un análisis inmediato en kg CO₂e.

Proyecto integrador Capstone: **De la Idea a la Realidad con Vibe Coding**.

---

## Características

- **Interfaz tipo chat**: Escribe en lenguaje natural, sin formularios complejos.
- **Análisis de texto**: Extracción automática de consumo (electricidad, vehículos, combustible, papel) en español e inglés.
- **Cálculo de huella de carbono**: Factores de emisión estándar; resultado en kg CO₂e con desglose por categoría.
- **Diseño minimalista** en tonos verdes, responsive.

---

## Tecnologías

- **React 18** + **Vite 5**
- **Tailwind CSS** (diseño y tema verde)
- Lógica de extracción: parser por patrones (simulado) + opción de **OpenAI** si se configura API key

---

## Instalación y ejecución

### Requisitos

- Node.js 18+ y npm (o pnpm/yarn)

### Pasos

```bash
# Clonar el repositorio (o descargar y entrar en la carpeta)
cd SWNT-Proyecto-Integrador-Capstone

# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
```

Abre en el navegador la URL que indique Vite (por ejemplo `http://localhost:5173`).

### Build para producción

```bash
npm run build
npm run preview   # opcional: previsualizar el build
```

La carpeta `dist` se puede desplegar en **Vercel**, **Netlify** o cualquier estático.

---

## Uso opcional de OpenAI

Para usar la API de OpenAI en lugar del parser local, crea un archivo `.env` en la raíz con:

```env
VITE_OPENAI_API_KEY=tu_api_key
```

Sin esta variable, la app usa el parser por reglas (funciona igual para el MVP).

---

## Estructura del proyecto

```
├── docs/
│   ├── MASTER_PROMPT.md   # Prompt maestro del proyecto
│   └── BITACORA.md        # Bitácora: prompts, IA, debugging
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # ChatMessage, CarbonResult, SuggestionChips
│   ├── lib/
│   │   ├── aiTextParser.js    # Extracción de datos del texto
│   │   └── carbonCalculations.js  # Cálculo CO2e
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## Documentación adicional

- **Master Prompt y visión**: `docs/MASTER_PROMPT.md`
- **Bitácora (prompts, iteración, IA, debugging)**: `docs/BITACORA.md`

---

## Licencia

Proyecto educativo – Capstone Vibe Coding.
