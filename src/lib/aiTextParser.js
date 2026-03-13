/**
 * "IA" de análisis de texto: extrae datos de consumo desde descripciones en lenguaje natural.
 * Funciona en español e inglés. Puede reemplazarse por una API real (OpenAI, etc.).
 *
 * Patrones que reconoce:
 * - Electricidad: "200 kWh", "200kWh", "gastamos X de luz"
 * - Vehículos: "5 camionetas", "3 furgonetas", "2 coches", "X delivery vans"
 * - Gas/combustible: "50 litros de gasolina", "X L de diesel"
 * - Papel/recursos: "10 resmas de papel"
 */

const PATTERNS = {
  // Electricidad (kWh)
  electricity: [
    /\b(\d+(?:[.,]\d+)?)\s*(?:kwh|kilovatios?|kw\s*h)\b/i,
    /\b(?:gastamos?|consumimos?|usamos?)\s*(?:alrededor de\s*)?(\d+(?:[.,]\d+)?)\s*(?:de\s*)?(?:luz|electricidad|energía)\b/i,
    /\b(?:luz|electricidad)\s*[:\s]*(\d+(?:[.,]\d+)?)\s*(?:kwh)?\b/i,
  ],
  // Vehículos (cantidad y tipo para estimar km o combustible)
  vehicles: [
    /\b(\d+)\s*(?:camionetas?|furgonetas?|vans?|delivery\s*vans?)\b/i,
    /\b(\d+)\s*(?:coches?|carros?|autos?|cars?)\b/i,
    /\b(\d+)\s*(?:motos?|motocicletas?)\b/i,
    /\b(?:usamos?|tenemos?)\s*(\d+)\s*(?:vehículos?|vehicles?)\b/i,
  ],
  // Combustible (litros)
  fuel: [
    /\b(\d+(?:[.,]\d+)?)\s*(?:litros?|L)\s*(?:de\s*)?(?:gasolina|diesel|diésel|petróleo)\b/i,
    /\b(?:gasolina|diesel)\s*[:\s]*(\d+(?:[.,]\d+)?)\s*(?:litros?|L)\b/i,
  ],
  // Papel (resmas, paquetes)
  paper: [
    /\b(\d+)\s*(?:resmas?|paquetes?)\s*(?:de\s*)?papel\b/i,
  ],
};

function extractNumber(str) {
  if (typeof str !== 'string') return null;
  const normalized = str.replace(',', '.');
  const n = parseFloat(normalized);
  return Number.isFinite(n) ? n : null;
}

function matchFirst(patterns, text) {
  for (const p of patterns) {
    const m = text.match(p);
    if (m && m[1]) return extractNumber(m[1].replace(',', '.')) ?? parseInt(m[1], 10);
  }
  return null;
}

/**
 * Analiza un texto en lenguaje natural y devuelve un objeto con los consumos extraídos.
 * @param {string} text - Descripción libre del usuario
 * @returns {{ electricity: number, vehicles: number, fuelLiters: number, paperResmas: number, raw: string }}
 */
export function parseConsumptionFromText(text) {
  if (!text || typeof text !== 'string') {
    return { electricity: 0, vehicles: 0, fuelLiters: 0, paperResmas: 0, raw: '' };
  }

  const trimmed = text.trim();
  const electricity = matchFirst(PATTERNS.electricity, trimmed);
  const vehicles = matchFirst(PATTERNS.vehicles, trimmed);
  const fuelLiters = matchFirst(PATTERNS.fuel, trimmed);
  const paperResmas = matchFirst(PATTERNS.paper, trimmed);

  return {
    electricity: electricity ?? 0,
    vehicles: vehicles ?? 0,
    fuelLiters: fuelLiters ?? 0,
    paperResmas: paperResmas ?? 0,
    raw: trimmed,
  };
}

/**
 * Opcional: si existe VITE_OPENAI_API_KEY, se puede llamar a una API real
 * para extracción con IA. Por ahora devolvemos null (usar parser local).
 */
export async function parseWithAI(text) {
  const apiKey = import.meta.env?.VITE_OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `Eres un asistente que extrae datos de consumo de texto. Responde SOLO un JSON con claves: electricity_kwh (número), vehicles_count (número), fuel_liters (número), paper_resmas (número). Si no hay dato, usa 0. Ejemplo: {"electricity_kwh":200,"vehicles_count":5,"fuel_liters":0,"paper_resmas":0}`,
          },
          { role: 'user', content: text },
        ],
        temperature: 0.1,
      }),
    });
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) return null;
    const parsed = JSON.parse(content.replace(/[\s\S]*?(\{[\s\S]*\})[\s\S]*/, '$1'));
    return {
      electricity: Number(parsed.electricity_kwh) || 0,
      vehicles: Number(parsed.vehicles_count) || 0,
      fuelLiters: Number(parsed.fuel_liters) || 0,
      paperResmas: Number(parsed.paper_resmas) || 0,
      raw: text,
    };
  } catch {
    return null;
  }
}
