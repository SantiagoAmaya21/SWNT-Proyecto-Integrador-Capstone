export default function SuggestionChips({ suggestions, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {suggestions.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(s)}
          className="rounded-full border border-eco-300 bg-white/80 px-4 py-2 text-sm text-eco-700 hover:bg-eco-50 hover:border-eco-400 transition-colors text-left max-w-full"
        >
          {s}
        </button>
      ))}
    </div>
  )
}
