'use client';

import { useEffect, useState, useCallback } from 'react';
import { FaTrash, FaEnvelope, FaUser, FaPhone, FaCalendarAlt, FaTimes, FaInbox, FaSearch } from 'react-icons/fa';
import Swal from '@/lib/swal';
import AdminPagination from '@/components/Admin/AdminPagination';

export default function ContactsAdminPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(9);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/admin/contacts?${params.toString()}`);
      const data = await res.json();
      setContacts(data.contacts || []);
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
  }, [page, limit, debouncedSearch]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This message will be permanently deleted!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, keep it'
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/admin/contacts?id=${id}`, { method: 'DELETE' });
        if (res.ok) {
          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'The inquiry has been removed.',
            timer: 2000,
            showConfirmButton: false
          });
          if (contacts.length === 1 && page > 1) {
            setPage((p) => p - 1);
          } else {
            fetchContacts();
          }
          if (selectedContact?.id === id) {
            setIsModalOpen(false);
            setSelectedContact(null);
          }
        }
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete the inquiry.'
        });
      }
    }
  };

  const openContact = (contact) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-4 sm:p-8 lg:p-12 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 leading-none" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            Client Inquiries
          </h1>
          <p className="text-slate-500 font-medium">Manage and respond to messages from your clients.</p>
        </div>
        <div className="bg-white px-6 py-4 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4CA6AE]/10 flex items-center justify-center text-[#4CA6AE]">
            <FaInbox size={20} />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 leading-none">{total}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total Messages</div>
          </div>
        </div>
      </div>

      {/* Search & Page Size Toolbar */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-4 sm:p-6 mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <search className="relative flex-1">
          <label htmlFor="admin-contacts-search" className="sr-only">
            Search inquiries by name, phone, email, or message
          </label>
          <FaSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={14}
            aria-hidden="true"
          />
          <input
            id="admin-contacts-search"
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by name, phone, email, or message..."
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

        <div className="sm:w-44">
          <label htmlFor="admin-contacts-limit" className="sr-only">
            Inquiries per page
          </label>
          <select
            id="admin-contacts-limit"
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#4CA6AE] outline-none text-sm font-bold text-slate-700 cursor-pointer"
          >
            <option value={9}>9 / page</option>
            <option value={18}>18 / page</option>
            <option value={36}>36 / page</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-20 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-[#EA6490] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Loading Inquiries...</p>
        </div>
      ) : contacts.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-20 text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-6">
            <FaEnvelope size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            {debouncedSearch ? 'No Matching Inquiries' : 'No Inquiries Yet'}
          </h3>
          <p className="text-slate-500">
            {debouncedSearch
              ? 'Try adjusting your search query.'
              : 'When clients contact you, their messages will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact) => (
            <div 
              key={contact.id} 
              className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 transition-all hover:shadow-xl hover:shadow-slate-100 group cursor-pointer relative overflow-hidden"
              onClick={() => openContact(contact)}
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(contact.id);
                  }}
                  className="w-10 h-10 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                >
                  <FaTrash size={14} />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#EA6490]/10 group-hover:text-[#EA6490] transition-colors">
                  <FaUser size={20} />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 uppercase tracking-tight line-clamp-1">{contact.name}</h3>
                  <p className="text-xs font-bold text-slate-400 flex items-center gap-2 mt-1">
                    <FaCalendarAlt className="text-[#4CA6AE]" />
                    {formatDate(contact.createdAt)}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                    <FaPhone size={12} />
                  </div>
                  <span className="text-sm font-bold">{contact.phone}</span>
                </div>
                {contact.email && (
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                      <FaEnvelope size={12} />
                    </div>
                    <span className="text-sm font-bold truncate">{contact.email}</span>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
                <p className="text-sm text-slate-500 line-clamp-3 font-medium leading-relaxed italic">
                  "{contact.message}"
                </p>
              </div>

              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:bg-[#4CA6AE] hover:shadow-lg hover:shadow-[#4CA6AE]/20">
                View Full Message
              </button>
            </div>
          ))}
          </div>

          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
            <AdminPagination
              page={page}
              totalPages={totalPages}
              total={total}
              limit={limit}
              onPageChange={setPage}
              itemLabel="inquiries"
              className="border-t-0"
            />
          </div>
        </div>
      )}

      {/* Modal View */}
      {isModalOpen && selectedContact && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl relative z-10 overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 sm:p-12">
              <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[2rem] bg-[#EA6490]/10 flex items-center justify-center text-[#EA6490]">
                     <FaUser size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{selectedContact.name}</h2>
                    <p className="text-slate-400 font-bold flex items-center gap-2 mt-1">
                      <FaCalendarAlt className="text-[#4CA6AE]" />
                      {formatDate(selectedContact.createdAt)}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-slate-100 transition-all border border-slate-100"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <FaPhone className="text-[#4CA6AE]" /> Phone Number
                  </div>
                  <div className="text-lg font-black text-slate-800">{selectedContact.phone}</div>
                </div>
                {selectedContact.email && (
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <FaEnvelope className="text-[#EA6490]" /> Email Address
                    </div>
                    <div className="text-lg font-black text-slate-800 break-all">{selectedContact.email}</div>
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-10">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2">
                  <FaInbox className="text-[#4CA6AE]" /> Full Message Content
                </div>
                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 min-h-[150px]">
                  <p className="text-slate-600 font-medium leading-relaxed italic">
                    {selectedContact.message}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`tel:${selectedContact.phone}`}
                  className="flex-1 bg-[#4CA6AE] hover:bg-[#3d8c94] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all text-center shadow-lg shadow-[#4CA6AE]/20"
                >
                  Call Client
                </a>
                {selectedContact.email && (
                  <a 
                    href={`mailto:${selectedContact.email}`}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all text-center shadow-lg shadow-slate-900/10"
                  >
                    Send Email
                  </a>
                )}
                <button 
                  onClick={() => handleDelete(selectedContact.id)}
                  className="w-full sm:w-auto px-8 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all border border-rose-100"
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 border-t border-slate-100 text-center">
               <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">Puri Skin Clinic • Secured Transmission</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
