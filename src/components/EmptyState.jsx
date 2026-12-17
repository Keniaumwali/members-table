
function EmptyState({ onClear }) {
  return (
    <div className="py-12 text-center">
      <h3 className="text-lg font-semibold text-slate-800">
        No members found
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Try changing your search or filter criteria.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Clear search and filters
      </button>
    </div>
  )
}

export default EmptyState
