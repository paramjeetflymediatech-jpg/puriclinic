'use client';

import Link from 'next/link';
import { FaPlus, FaBlog } from 'react-icons/fa';
import AdminBlogsList from '@/components/Admin/AdminBlogsList';

export default function AllAdminBlogsPage() {
  return (
    <div className="p-4 sm:p-8 lg:p-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
        <div>
          <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#4CA6AE] mb-2">
            <FaBlog aria-hidden="true" /> Editorial Directory
          </span>
          <h1
            className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 leading-none"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            All Blog Articles
          </h1>
          <p className="text-slate-500 font-medium">
            Search, filter, paginate, and manage every published and draft blog post in one place.
          </p>
        </div>

        <Link
          href="/admin/blogs?new=1"
          className="inline-flex items-center gap-2.5 bg-[#EA6490] hover:bg-[#d4547a] text-white px-7 py-4 rounded-2xl transition-all font-black text-xs uppercase tracking-widest shadow-lg shadow-[#EA6490]/20"
        >
          <FaPlus aria-hidden="true" />
          <span>Add New Blog</span>
        </Link>
      </div>

      <AdminBlogsList title="All Blogs Directory" defaultLimit={20} />
    </div>
  );
}
