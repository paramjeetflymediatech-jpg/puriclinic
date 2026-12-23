'use client';
import { useEffect, useState, useCallback } from 'react';
import { FaClock, FaUser, FaPhone, FaStethoscope, FaSearch, FaTimes } from 'react-icons/fa';
import AdminPagination from '@/components/Admin/AdminPagination';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (statusFilter !== 'all') params.set('status', statusFilter);

      const res = await fetch(`/api/admin/appointments?${params.toString()}`);
      const data = await res.json();
      setAppointments(data.appointments || []);
      setTotal(data.total ?? 0);
      setTotalPages(data.totalPages ?? 1);
      if (data.page && data.page !== page) {
        setPage(data.page);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, statusFilter]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  return (
    <div className="p-4 sm:p-8 lg:p-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 leading-none" style={{ fontFamily: 'var(--font-playfair), serif' }}>Appointments</h1>
        <p className="text-slate-500 font-medium">Manage and track all patient consultations.</p>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-xl hover:shadow-slate-100">
        <div className="p-6 sm:p-8 border-b border-slate-50 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-3">
              <span className="w-2 h-8 bg-[#EA6490] rounded-full"></span>
              Recent Sessions
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                Total: {total}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
            <search className="lg:col-span-6 relative">
              <label htmlFor="admin-appointments-search" className="sr-only">
                Search appointments by name, phone, email, or service
              </label>
              <FaSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={14}
                aria-hidden="true"
              />
              <input
                id="admin-appointments-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by patient, phone, email, or service..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#EA6490] focus:ring-4 focus:ring-[#EA6490]/10 outline-none text-sm font-semibold text-slate-700 placeholder:text-slate-400 transition-all"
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
              <label htmlFor="admin-appointments-status" className="sr-only">
                Filter by status
              </label>
              <select
                id="admin-appointments-status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#EA6490] outline-none text-sm font-bold text-slate-700 cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="admin-appointments-limit" className="sr-only">
                Appointments per page
              </label>
              <select
                id="admin-appointments-limit"
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#EA6490] outline-none text-sm font-bold text-slate-700 cursor-pointer"
              >
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden divide-y divide-slate-100">
          {loading ? (
            <div className="p-10 text-center text-slate-400 font-medium italic animate-pulse">Accessing registry...</div>
          ) : appointments.length === 0 ? (
            <div className="p-10 text-center text-slate-400 font-medium italic">No appointments records.</div>
          ) : appointments.map(app => (
            <div key={app.id} className="p-6 space-y-4 hover:bg-slate-50 transition-colors">
               <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EA6490]/10 flex items-center justify-center text-[#EA6490]">
                       <FaUser size={14} />
                    </div>
                    <div>
                       <div className="font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">{app.name}</div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-[#4CA6AE]">{app.service || 'General'}</span>
                    </div>
                  </div>
                  <span 
                    className={`
                      inline-flex items-center gap-1 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border
                      ${app.status === 'pending' 
                        ? 'bg-[#EA6490]/10 text-[#EA6490] border-[#EA6490]/20' 
                        : 'bg-[#4CA6AE]/10 text-[#4CA6AE] border-[#4CA6AE]/20'}
                    `}
                  >
                    {app.status}
                  </span>
               </div>

               <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Contact</div>
                    <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                       <FaPhone className="text-[10px] text-[#EA6490]" /> {app.phone}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Scheduled</div>
                    <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                       <FaClock className="text-[10px] text-[#4CA6AE]" /> {new Date(app.createdAt).toLocaleDateString()}
                    </div>
                  </div>
               </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
                <th className="p-6">Patient Details</th>
                <th className="p-6">Contact Info</th>
                <th className="p-6">Service Area</th>
                <th className="p-6">Status</th>
                <th className="p-6">Scheduled On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="5" className="p-16 text-center text-slate-400 font-medium italic animate-pulse">Synchronizing with server...</td></tr>
              ) : appointments.length === 0 ? (
                <tr><td colSpan="5" className="p-16 text-center text-slate-400 font-medium italic">No appointments found.</td></tr>
              ) : appointments.map(app => (
                <tr key={app.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-[#EA6490]/10 group-hover:text-[#EA6490] transition-colors">
                        <FaUser size={14} />
                      </div>
                      <div className="font-bold text-slate-900 leading-tight">{app.name}</div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                         <FaPhone size={10} className="text-[#EA6490]" />
                         {app.phone}
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium ml-4">{app.email}</div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 px-4 py-1.5 rounded-xl text-[11px] font-bold border border-slate-200">
                       <FaStethoscope className="text-[#4CA6AE]" />
                       {app.service || 'General'}
                    </div>
                  </td>
                  <td className="p-6">
                    <span 
                      className={`
                        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border
                        ${app.status === 'pending' 
                          ? 'bg-[#EA6490]/10 text-[#EA6490] border-[#EA6490]/20' 
                          : 'bg-[#4CA6AE]/10 text-[#4CA6AE] border-[#4CA6AE]/20'}
                      `}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${app.status === 'pending' ? 'bg-[#EA6490]' : 'bg-[#4CA6AE]'} animate-pulse`}></div>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-6">
                     <div className="flex flex-col gap-1">
                        <div className="text-xs font-bold text-slate-900">{new Date(app.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                        <div className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                           <FaClock size={10} />
                           {new Date(app.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                        </div>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <AdminPagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          onPageChange={setPage}
          itemLabel="appointments"
        />
      </div>
    </div>
  );
}
