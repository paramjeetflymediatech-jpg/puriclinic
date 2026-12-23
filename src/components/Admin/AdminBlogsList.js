'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  FaEdit,
  FaTrash,
  FaImage,
  FaEye,
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import Swal from '@/lib/swal';
import { AUTHOR_LIST, getAuthor } from '@/constants/authors';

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
 * Reusable paginated and searchable admin blog list table.
 * When `onEdit` is provided, clicking Edit invokes it; otherwise links to `/admin/blogs?edit=<id>`.
 */
export default function AdminBlogsList({
  title = 'Published Articles',
  onEdit = null,
  refreshKey = 0,
  showAllLink = false,
  defaultLimit = 10,
}) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(defaultLimit);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [authorFilter, setAuthorFilter] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (authorFilter !== 'all') params.set('author', authorFilter);

      const res = await fetch(`/api/admin/blogs/?${params.toString()}`);
      const data = await res.json();

      if (res.ok) {
        setBlogs(data.blogs || []);
        setTotal(data.total ?? 0);
        setTotalPages(data.totalPages ?? 1);
        if (data.page && data.page !== page) {
          setPage(data.page);
        }
      }
    } catch (err) {
      console.error('Failed to fetch blogs:', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, statusFilter, authorFilter]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs, refreshKey]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This article will be permanently removed!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, keep it',
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/blogs/?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'The blog article has been deleted.',
          timer: 2000,
          showConfirmButton: false,
        });
        if (blogs.length === 1 && page > 1) {
          setPage((p) => p - 1);
        } else {
          fetchBlogs();
        }
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to delete the article.',
      });
    }
  };

  const clearFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('all');
    setAuthorFilter('all');
    setPage(1);
  };

  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);
  const pageNumbers = buildPageNumbers(page, totalPages);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-20 transition-all hover:shadow-xl hover:shadow-slate-100">
      {/* Header & Filter Controls */}
      <div className="p-6 sm:p-8 border-b border-slate-100 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-8 bg-[#4CA6AE] rounded-full"></span>
            <div>
              <h2 id="blogs-table-heading" className="text-xl font-bold text-slate-800">
                {title}
              </h2>
              <p className="text-xs font-bold text-slate-400 mt-0.5">
                {total} {total === 1 ? 'article' : 'articles'} total
              </p>
            </div>
          </div>

          {showAllLink && (
            <Link
              href="/admin/blogs/all"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-[#EA6490] text-white px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-sm self-start md:self-auto"
            >
              <span>View All Blogs Page</span>
              <FaExternalLinkAlt size={11} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
          <search className="lg:col-span-5 relative">
            <label htmlFor="admin-blog-search" className="sr-only">
              Search blogs by title, slug, or excerpt
            </label>
            <FaSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={14}
              aria-hidden="true"
            />
            <input
              id="admin-blog-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title, slug, or excerpt..."
              className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#4CA6AE] focus:ring-4 focus:ring-[#4CA6AE]/10 outline-none text-sm font-semibold text-slate-700 placeholder:text-slate-400 transition-all"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setDebouncedSearch('');
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
              >
                <FaTimes size={13} aria-hidden="true" />
              </button>
            )}
          </search>

          <div className="lg:col-span-3">
            <label htmlFor="admin-blog-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="admin-blog-status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#4CA6AE] outline-none text-sm font-bold text-slate-700 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published Only</option>
              <option value="draft">Drafts Only</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="admin-blog-author" className="sr-only">
              Filter by author
            </label>
            <select
              id="admin-blog-author"
              value={authorFilter}
              onChange={(e) => {
                setAuthorFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#4CA6AE] outline-none text-sm font-bold text-slate-700 cursor-pointer"
            >
              <option value="all">All Authors</option>
              {AUTHOR_LIST.map((author) => (
                <option key={author.slug} value={author.slug}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="admin-blog-limit" className="sr-only">
              Articles per page
            </label>
            <select
              id="admin-blog-limit"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#4CA6AE] outline-none text-sm font-bold text-slate-700 cursor-pointer"
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="blogs-table-heading"
        className="overflow-x-auto focus:outline-none"
      >
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
              <th scope="col" className="p-6 sm:p-8">Content Identity</th>
              <th scope="col" className="p-6 sm:p-8">Author</th>
              <th scope="col" className="p-6 sm:p-8">Route Link</th>
              <th scope="col" className="p-6 sm:p-8 text-right pr-10 sm:pr-12">Controls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr>
                <td colSpan={4} className="p-20 text-center text-slate-400 italic font-bold tracking-widest animate-pulse">
                  Synchronizing Editorial...
                </td>
              </tr>
            ) : blogs.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-16 text-center space-y-4">
                  <p className="text-slate-400 italic font-bold">
                    {debouncedSearch || statusFilter !== 'all' || authorFilter !== 'all'
                      ? 'No blog articles match your search or filters.'
                      : 'No articles found in the archive.'}
                  </p>
                  {(debouncedSearch || statusFilter !== 'all' || authorFilter !== 'all') && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                    >
                      <FaTimes size={11} aria-hidden="true" />
                      Clear Filters
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              blogs.map((b) => {
                const author = getAuthor(b.author_slug);
                return (
                  <tr key={b.id} className="hover:bg-slate-50/40 transition-colors group">
                    <td className="p-6 sm:p-8">
                      <div className="flex items-center gap-5">
                        <div className="w-24 h-16 rounded-2xl bg-slate-100 overflow-hidden relative shrink-0 border border-slate-100 shadow-sm transition-transform group-hover:scale-105">
                          {b.image_url ? (
                            <img src={b.image_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                              <FaImage size={24} aria-hidden="true" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 group-hover:text-[#EA6490] transition-colors leading-tight mb-1 text-base sm:text-lg flex items-center gap-2.5 flex-wrap">
                            <span>{b.title}</span>
                            {!b.is_published ? (
                              <span className="bg-amber-50 text-amber-700 text-[9px] px-2.5 py-1 rounded-md uppercase tracking-widest border border-amber-200 font-black">
                                Draft
                              </span>
                            ) : (
                              <span className="bg-emerald-50 text-emerald-700 text-[9px] px-2.5 py-1 rounded-md uppercase tracking-widest border border-emerald-200 font-black">
                                Published
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.18em]">
                            {b.createdAt
                              ? new Date(b.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })
                              : 'Unknown date'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 sm:p-8">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-100 bg-slate-50 shrink-0 relative">
                          <img src={author.image} alt={author.name} className="w-full h-full object-cover object-top" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800">{author.name}</div>
                          <div className="text-[10px] text-[#EA6490] font-bold">{author.degree}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 sm:p-8">
                      <span className="bg-white text-[#4CA6AE] px-4 py-2 rounded-xl text-[11px] font-black tracking-wide border border-slate-100 shadow-sm inline-block max-w-[240px] truncate">
                        /{b.slug}
                      </span>
                    </td>
                    <td className="p-6 sm:p-8 text-right pr-10 sm:pr-12 space-x-2 whitespace-nowrap">
                      <Link
                        href={`/${b.slug}/`}
                        target="_blank"
                        className="p-3.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-2xl transition-all inline-flex shadow-sm hover:shadow-lg hover:shadow-slate-900/20"
                        title="View Public Page"
                        aria-label={`View ${b.title}`}
                      >
                        <FaEye size={16} aria-hidden="true" />
                      </Link>
                      {onEdit ? (
                        <button
                          type="button"
                          onClick={() => onEdit(b)}
                          className="p-3.5 text-slate-400 hover:text-white hover:bg-[#4CA6AE] rounded-2xl transition-all inline-flex shadow-sm hover:shadow-lg hover:shadow-[#4CA6AE]/20"
                          title="Edit Story"
                          aria-label={`Edit ${b.title}`}
                        >
                          <FaEdit size={16} aria-hidden="true" />
                        </button>
                      ) : (
                        <Link
                          href={`/admin/blogs?edit=${b.id}`}
                          className="p-3.5 text-slate-400 hover:text-white hover:bg-[#4CA6AE] rounded-2xl transition-all inline-flex shadow-sm hover:shadow-lg hover:shadow-[#4CA6AE]/20"
                          title="Edit Story"
                          aria-label={`Edit ${b.title}`}
                        >
                          <FaEdit size={16} aria-hidden="true" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(b.id)}
                        className="p-3.5 text-slate-400 hover:text-white hover:bg-rose-500 rounded-2xl transition-all inline-flex shadow-sm hover:shadow-lg hover:shadow-rose-500/20"
                        title="Delete Story"
                        aria-label={`Delete ${b.title}`}
                      >
                        <FaTrash size={16} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <div className="px-6 sm:px-8 py-6 bg-slate-50/60 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-bold text-slate-500">
          Showing <span className="text-slate-900">{startItem}</span>–<span className="text-slate-900">{endItem}</span> of{' '}
          <span className="text-slate-900">{total}</span> articles
        </p>

        {totalPages > 1 && (
          <nav aria-label="Blog pagination" className="flex items-center gap-1.5 flex-wrap justify-center">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                  onClick={() => setPage(item)}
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
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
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
    </div>
  );
}
