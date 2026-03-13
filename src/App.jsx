import { useState } from 'react'
import { parseConsumptionFromText, parseWithAI } from './lib/aiTextParser'
import { calculateCarbonFootprint } from './lib/carbonCalculations'
import ChatMessage from './components/ChatMessage'
import CarbonResult from './components/CarbonResult'
import SuggestionChips from './components/SuggestionChips'

const SUGGESTIONS = [
  'Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de luz',
  'Consumimos 150 kWh de electricidad y 30 litros de diesel',
  '3 furgonetas, 80 kWh y 5 resmas de papel',
]

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: text }])
    setLoading(true)

    try {
      // Intentar API real si hay key; si no, usar parser local (simulado)
      let data = await parseWithAI(text)
      if (!data) data = parseConsumptionFromText(text)

      const result = calculateCarbonFootprint(data)
      const hasData = data.electricity > 0 || data.vehicles > 0 || data.fuelLiters > 0 || data.paperResmas > 0

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: hasData
            ? `He analizado tu descripción. Aquí está el resultado de tu huella de carbono.`
            : 'No pude extraer datos de consumo. Prueba escribiendo algo como: "Hoy usamos 5 camionetas y 200 kWh de luz".',
          analysis: hasData ? result : null,
          extracted: hasData ? data : null,
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Ocurrió un error al analizar. Intenta de nuevo.', analysis: null },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleSuggestion(s) {
    setInput(s)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-eco-200/60 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="font-display font-semibold text-eco-800 text-xl">EcoTrack AI</h1>
          <p className="text-sage-500 text-sm mt-0.5">
            Describe tus actividades y calcula tu huella de carbono al instante
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col">
        <div className="chat-messages flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-eco-700/90 text-sm mb-4">
                Escribe en lenguaje natural qué consumiste hoy, por ejemplo:
              </p>
              <SuggestionChips suggestions={SUGGESTIONS} onSelect={handleSuggestion} />
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i}>
              <ChatMessage message={msg} />
              {msg.analysis && <CarbonResult result={msg.analysis} className="mt-3" />}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-eco-600 text-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-eco-500 animate-pulse" />
              Analizando...
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="pt-4 border-t border-eco-200/60">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Hoy usamos 5 camionetas y 200 kWh de luz..."
              className="flex-1 rounded-xl border border-eco-200 bg-white px-4 py-3 text-eco-900 placeholder:text-eco-400 focus:outline-none focus:ring-2 focus:ring-eco-500/50 focus:border-eco-500"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-eco-600 text-white px-5 py-3 font-medium hover:bg-eco-700 focus:outline-none focus:ring-2 focus:ring-eco-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none transition-colors"
            >
              Enviar
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
