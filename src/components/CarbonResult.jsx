export default function CarbonResult({ result, className = '' }) {
  if (!result || result.breakdown.length === 0) return null

  return (
    <div
      className={`rounded-2xl border border-eco-200 bg-white/95 shadow-sm overflow-hidden ${className}`}
    >
      <div className="bg-eco-50 px-4 py-3 border-b border-eco-100">
        <p className="text-eco-800 font-display font-semibold">Huella de carbono estimada</p>
        <p className="text-2xl font-display font-bold text-eco-700 mt-1">
          {result.totalKg} <span className="text-lg font-normal text-eco-600">kg CO₂e</span>
        </p>
      </div>
      <ul className="divide-y divide-eco-100">
        {result.breakdown.map((item, i) => (
          <li key={i} className="px-4 py-3 flex justify-between items-center text-sm">
            <span className="text-eco-800">
              {item.label}: {item.value} {item.unit}
            </span>
            <span className="font-medium text-eco-600">{item.kg} kg CO₂e</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
