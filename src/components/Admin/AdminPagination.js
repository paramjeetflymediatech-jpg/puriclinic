'use client';

import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-left');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push('ellipsis-right');
  pages.push(totalPages);

  return pages;
}

/**
 * Shared accessible pagination footer for admin tables and grids.
 */
export default function AdminPagination({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
  itemLabel = 'items',
  className = '',
}) {
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);
  const pageNumbers = buildPageNumbers(page, totalPages);

  return (
    <div
      className={`px-6 sm:px-8 py-6 bg-slate-50/60 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
    >
      <p className="text-xs font-bold text-slate-500">
        Showing <span className="text-slate-900">{startItem}</span>–<span className="text-slate-900">{endItem}</span> of{' '}
        <span className="text-slate-900">{total}</span> {itemLabel}
      </p>

      {totalPages > 1 && (
        <nav aria-label={`${itemLabel} pagination`} className="flex items-center gap-1.5 flex-wrap justify-center">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page <= 1}
            aria-label="Previous page"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <FaChevronLeft size={10} aria-hidden="true" />
            <span>Prev</span>
          </button>

          {pageNumbers.map((item) =>
            typeof item === 'string' ? (
              <span key={item} className="px-2 text-xs font-bold text-slate-400">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={item === page ? 'page' : undefined}
                className={`min-w-[36px] h-9 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  item === page
                    ? 'bg-[#EA6490] text-white shadow-md shadow-[#EA6490]/20'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#EA6490] hover:text-[#EA6490]'
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            aria-label="Next page"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <span>Next</span>
            <FaChevronRight size={10} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
