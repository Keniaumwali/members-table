
function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  const pageItems = []

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pageItems.push(i)
    }
  } else {
    pageItems.push(1)

    if (page > 3) {
      pageItems.push('start-ellipsis')
    }

    for (
      let i = Math.max(2, page - 1);
      i <= Math.min(totalPages - 1, page + 1);
      i++
    ) {
      pageItems.push(i)
    }

    if (page < totalPages - 2) {
      pageItems.push('end-ellipsis')
    }

    pageItems.push(totalPages)
  }

  return (
    <nav
      aria-label="Table pagination"
      className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row"
    >
      <p className="text-sm text-slate-500" aria-live="polite">
        Page <span className="font-semibold text-slate-800">{page}</span> of{' '}
        <span className="font-semibold text-slate-800">{totalPages}</span>
        {' '}({total} members)
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {pageItems.map((item) => {
          if (typeof item === 'string') {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="px-1 text-slate-400"
              >
                ...
              </span>
            )
          }

          return (
            <button
              key={item}
              type="button"
              aria-label={`Go to page ${item}`}
              aria-current={page === item ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className={`min-w-9 rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                page === item
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item}
            </button>
          )
        })}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </nav>
  )
}

export default TablePagination
