'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, Phone, User, Calendar, MessageSquare, RefreshCw, LogOut, 
  CheckCircle, ShieldCheck, Mail, FileText, Trash2, Edit, Plus, X, Compass
} from 'lucide-react';

interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  model: string;
  notes?: string;
  status: 'Pending' | 'Dihubungi' | 'Selesai';
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  colorName: string;
  colorHex: string;
  image: string;
  year: string;
  engine?: string;
  capacity?: string;
  transmission?: string;
  tagline?: string;
  description?: string;
  specs?: Record<string, string | number>;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'bookings' | 'products'>('bookings');

  // Bookings CRM States
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(null);

  // Products CMS States
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  
  // Product Form Dialog States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Product Form Fields
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('URBAN');
  const [prodColorName, setProdColorName] = useState('');
  const [prodColorHex, setProdColorHex] = useState('#D63A2F');
  const [prodYear, setProdYear] = useState('2025');
  const [prodEngine, setProdEngine] = useState('');
  const [prodCapacity, setProdCapacity] = useState('');
  const [prodTransmission, setProdTransmission] = useState('Automatic CVT');
  const [prodTagline, setProdTagline] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodSpecsText, setProdSpecsText] = useState('');

  const [formError, setFormError] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Authenticate using simple PIN: '1234'
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1234') {
      setIsAuthenticated(true);
      setLoginError('');
      localStorage.setItem('vesmet_admin_auth', 'true');
    } else {
      setLoginError('Kode PIN salah. Silakan coba lagi.');
      setPasscode('');
    }
  };

  useEffect(() => {
    const isAuth = localStorage.getItem('vesmet_admin_auth');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
      fetchProducts();
    }
  }, [isAuthenticated]);

  const fetchBookings = async () => {
    setBookingsLoading(true);
    try {
      const res = await fetch('/api/booking');
      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings);
      }
    } catch {
      console.error('Error fetching bookings');
    } finally {
      setBookingsLoading(false);
    }
  };

  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch {
      console.error('Error fetching products');
    } finally {
      setProductsLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (id: string, newStatus: 'Pending' | 'Dihubungi' | 'Selesai') => {
    setUpdatingBookingId(id);
    try {
      const res = await fetch('/api/booking', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings(prev => 
          prev.map(item => item.id === id ? { ...item, status: newStatus } : item)
        );
      }
    } catch {
      console.error('Error updating booking status');
    } finally {
      setUpdatingBookingId(null);
    }
  };

  // Open modal to add product
  const handleAddProductClick = () => {
    setEditingProduct(null);
    setProdName('');
    setProdPrice('');
    setProdCategory('URBAN');
    setProdColorName('');
    setProdColorHex('#D63A2F');
    setProdYear('2025');
    setProdEngine('');
    setProdCapacity('');
    setProdTransmission('Automatic CVT');
    setProdTagline('');
    setProdDescription('');
    setProdSpecsText(JSON.stringify({
      "Tipe Mesin": "i-get, Single Cylinder, 3-Valves",
      "Kapasitas Mesin": "154.8 cc",
      "Daya Maksimal": "8.7 kW / 7,500 rpm",
      "Torsi Maksimal": "12.0 Nm / 5,000 rpm",
      "Sistem Bahan Bakar": "Electronic Injection",
      "Kapasitas Tangki": "7.0 L"
    }, null, 2));
    setFormError('');
    setIsProductModalOpen(true);
  };

  // Open modal to edit product
  const handleEditProductClick = (product: Product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdPrice(String(product.price));
    setProdCategory(product.category);
    setProdColorName(product.colorName);
    setProdColorHex(product.colorHex);
    setProdYear(product.year);
    setProdEngine(product.engine || '');
    setProdCapacity(product.capacity || '');
    setProdTransmission(product.transmission || 'Automatic CVT');
    setProdTagline(product.tagline || '');
    setProdDescription(product.description || '');
    setProdSpecsText(JSON.stringify(product.specs || {}, null, 2));
    setFormError('');
    setIsProductModalOpen(true);
  };

  // Handle product save (Add or Update)
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodColorName || !prodColorHex) {
      setFormError('Mohon lengkapi seluruh kolom wajib.');
      return;
    }

    let parsedSpecs = {};
    try {
      if (prodSpecsText.trim()) {
        parsedSpecs = JSON.parse(prodSpecsText);
      }
    } catch (_err) {
      setFormError('Format JSON spesifikasi teknis tidak valid.');
      return;
    }

    setFormSubmitting(true);
    setFormError('');

    const payload = {
      id: editingProduct?.id,
      name: prodName,
      price: Number(prodPrice),
      category: prodCategory,
      colorName: prodColorName,
      colorHex: prodColorHex,
      year: prodYear,
      engine: prodEngine,
      capacity: prodCapacity,
      transmission: prodTransmission,
      tagline: prodTagline,
      description: prodDescription,
      specs: parsedSpecs,
    };

    try {
      const method = editingProduct ? 'PUT' : 'POST';
      const response = await fetch('/api/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (data.success) {
        setIsProductModalOpen(false);
        fetchProducts(); // reload
      } else {
        setFormError(data.error || 'Gagal menyimpan data produk.');
      }
    } catch {
      setFormError('Gagal menghubungi server.');
    } finally {
      setFormSubmitting(false);
    }
  };

  // Handle product delete
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk Vespa ini dari katalog?')) {
      return;
    }

    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.filter(p => p.id !== id));
      } else {
        alert(data.error || 'Gagal menghapus produk.');
      }
    } catch {
      alert('Gagal menghubungi server.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasscode('');
    localStorage.removeItem('vesmet_admin_auth');
  };

  // Filtered lists
  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(bookingSearch.toLowerCase()) || 
                          b.phone.includes(bookingSearch) ||
                          b.email.toLowerCase().includes(bookingSearch.toLowerCase()) ||
                          b.model.toLowerCase().includes(bookingSearch.toLowerCase());
    const matchesModel = filterType === 'All' || b.model === filterType;
    const matchesStatus = filterStatus === 'All' || b.status === filterStatus;
    
    return matchesSearch && matchesModel && matchesStatus;
  });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.colorName.toLowerCase().includes(productSearch.toLowerCase())
  );

  // CRM Analytics
  const totalLeads = bookings.length;
  const pendingLeads = bookings.filter(b => b.status === 'Pending').length;
  const inProgressLeads = bookings.filter(b => b.status === 'Dihubungi').length;
  const solvedLeads = bookings.filter(b => b.status === 'Selesai').length;

  if (!isAuthenticated) {
    // PIN Login Screen
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-vesmet-bg px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-[400px] bg-white border-[0.5px] border-vesmet-gray/30 p-8 rounded-lg shadow-xl text-center space-y-6"
        >
          <div className="mx-auto h-12 w-12 rounded-full bg-vesmet-red/10 border-[0.5px] border-vesmet-red/20 flex items-center justify-center text-vesmet-red">
            <Lock size={20} />
          </div>
          <div>
            <h2 className="font-bebas text-3xl tracking-wider text-vesmet-dark uppercase">
              Portal Dealer VESMET
            </h2>
            <p className="font-dmsans text-xs text-vesmet-gray mt-1">
              Khusus staff administrasi dan sales advisor. Masukkan PIN untuk mengakses dashboard data.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                maxLength={6}
                required
                placeholder="Masukkan PIN Akses (Demo: 1234)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full text-center tracking-widest font-bold font-dmsans text-lg bg-vesmet-bg border-[0.5px] border-vesmet-gray/30 rounded px-4 py-3 outline-none focus:border-vesmet-red transition-colors duration-300"
              />
            </div>

            {loginError && (
              <p className="text-xs text-vesmet-red font-semibold">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark py-4 rounded-full hover:bg-vesmet-red transition-colors duration-300"
            >
              Masuk Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-vesmet-bg py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b-[0.5px] border-vesmet-gray/20 pb-6 gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={18} className="text-vesmet-red" />
              <span className="font-bebas text-sm tracking-widest text-vesmet-red uppercase">
                Panel Kontrol Internal
              </span>
            </div>
            <h1 className="font-bebas text-4xl sm:text-5xl text-vesmet-dark tracking-wide uppercase leading-none">
              CRM & Dealer Dashboard
            </h1>
            <p className="font-dmsans text-xs text-vesmet-gray">
              Pengelolaan inquiries booking unit, penjadwalan test ride, dan katalog produk dealer Surabaya.
            </p>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-center">
            <button
              onClick={() => { fetchBookings(); fetchProducts(); }}
              className="flex items-center space-x-1.5 border-[0.5px] border-vesmet-dark/30 hover:border-vesmet-dark hover:bg-white text-vesmet-dark px-4 py-2.5 rounded font-dmsans text-xs font-bold transition-all duration-300"
            >
              <RefreshCw size={14} className={bookingsLoading || productsLoading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 bg-vesmet-red border-[0.5px] border-transparent hover:bg-red-700 text-white px-4 py-2.5 rounded font-dmsans text-xs font-bold transition-all duration-300"
            >
              <LogOut size={14} />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex space-x-4 border-b-[0.5px] border-vesmet-gray/20 pb-1">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`font-bebas text-xl tracking-wider uppercase pb-2 px-1 relative transition-colors duration-300 ${
              activeTab === 'bookings' ? 'text-vesmet-dark' : 'text-vesmet-gray hover:text-vesmet-dark'
            }`}
          >
            Booking Sesi Test Ride
            {activeTab === 'bookings' && (
              <motion.div layoutId="adminTabLine" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-vesmet-red" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`font-bebas text-xl tracking-wider uppercase pb-2 px-1 relative transition-colors duration-300 ${
              activeTab === 'products' ? 'text-vesmet-dark' : 'text-vesmet-gray hover:text-vesmet-dark'
            }`}
          >
            Katalog Unit Vespa
            {activeTab === 'products' && (
              <motion.div layoutId="adminTabLine" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-vesmet-red" />
            )}
          </button>
        </div>

        {/* TAB 1: BOOKINGS CRM */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {/* Analytics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg">
                <p className="font-dmsans text-[10px] uppercase font-bold text-vesmet-gray tracking-wider">
                  Total Reservasi
                </p>
                <p className="font-bebas text-4xl text-vesmet-dark mt-1 leading-none">
                  {totalLeads}
                </p>
              </div>
              <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg border-l-4 border-l-yellow-500">
                <p className="font-dmsans text-[10px] uppercase font-bold text-vesmet-gray tracking-wider">
                  Belum Diproses
                </p>
                <p className="font-bebas text-4xl text-yellow-600 mt-1 leading-none">
                  {pendingLeads}
                </p>
              </div>
              <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg border-l-4 border-l-blue-500">
                <p className="font-dmsans text-[10px] uppercase font-bold text-vesmet-gray tracking-wider">
                  Sudah Dihubungi
                </p>
                <p className="font-bebas text-4xl text-blue-600 mt-1 leading-none">
                  {inProgressLeads}
                </p>
              </div>
              <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg border-l-4 border-l-green-500">
                <p className="font-dmsans text-[10px] uppercase font-bold text-vesmet-gray tracking-wider">
                  Selesai Uji Coba
                </p>
                <p className="font-bebas text-4xl text-green-600 mt-1 leading-none">
                  {solvedLeads}
                </p>
              </div>
            </div>

            {/* Search and Filters Block */}
            <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="flex-grow max-w-md relative">
                <input
                  type="text"
                  placeholder="Cari nama, telp, email, atau model Vespa..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  className="w-full font-dmsans text-xs bg-vesmet-bg border-[0.5px] border-vesmet-gray/30 rounded pl-10 pr-4 py-3 outline-none focus:border-vesmet-dark transition-colors duration-300"
                />
                <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-vesmet-gray">
                  <User size={14} />
                </span>
              </div>

              {/* Filters */}
              <div className="flex items-center space-x-3 shrink-0">
                <div className="flex flex-col space-y-1 text-[10px] font-dmsans uppercase font-bold text-vesmet-gray">
                  <span>Varian Unit:</span>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-vesmet-bg border-[0.5px] border-vesmet-gray/30 rounded p-2 text-xs font-medium text-vesmet-dark outline-none cursor-pointer"
                  >
                    <option value="All">Semua Model</option>
                    {Array.from(new Set(bookings.map(b => b.model))).map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col space-y-1 text-[10px] font-dmsans uppercase font-bold text-vesmet-gray">
                  <span>Filter Status:</span>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-vesmet-bg border-[0.5px] border-vesmet-gray/30 rounded p-2 text-xs font-medium text-vesmet-dark outline-none cursor-pointer"
                  >
                    <option value="All">Semua Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Dihubungi">Dihubungi</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white border-[0.5px] border-vesmet-gray/30 rounded-lg overflow-hidden shadow-sm">
              {bookingsLoading ? (
                <div className="py-20 text-center font-dmsans text-sm text-vesmet-gray">
                  Sedang memuat data booking...
                </div>
              ) : filteredBookings.length === 0 ? (
                <div className="py-20 text-center font-dmsans text-sm text-vesmet-gray">
                  Tidak ada pengajuan reservasi yang ditemukan.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-dmsans">
                    <thead>
                      <tr className="bg-vesmet-dark text-white uppercase text-[10px] tracking-wider border-b-[0.5px] border-vesmet-gray/20">
                        <th className="py-4 px-6 font-bold">Pelanggan</th>
                        <th className="py-4 px-6 font-bold">Model Vespa</th>
                        <th className="py-4 px-6 font-bold">Tanggal Pilihan</th>
                        <th className="py-4 px-6 font-bold">Catatan</th>
                        <th className="py-4 px-6 font-bold">Tgl Pengajuan</th>
                        <th className="py-4 px-6 font-bold">Status</th>
                        <th className="py-4 px-6 font-bold text-center">Tindakan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-[0.5px] divide-vesmet-gray/20">
                      {filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-vesmet-bg/30 transition-colors duration-200">
                          {/* Name, Phone & Email */}
                          <td className="py-4 px-6 space-y-1">
                            <p className="font-bold text-vesmet-dark text-sm">{b.name}</p>
                            <div className="flex items-center space-x-1.5 text-vesmet-gray">
                              <Phone size={11} className="shrink-0" />
                              <span>{b.phone}</span>
                            </div>
                            <div className="flex items-center space-x-1.5 text-vesmet-gray">
                              <Mail size={11} className="shrink-0" />
                              <span>{b.email}</span>
                            </div>
                          </td>

                          {/* Model */}
                          <td className="py-4 px-6">
                            <p className="font-bold text-vesmet-dark text-sm">{b.model}</p>
                          </td>

                          {/* Preferred Date */}
                          <td className="py-4 px-6 whitespace-nowrap text-vesmet-dark font-medium">
                            <div className="flex items-center space-x-1.5">
                              <Calendar size={12} className="text-vesmet-red" />
                              <span>
                                {new Date(b.preferredDate).toLocaleDateString('id-ID', {
                                  weekday: 'short',
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric'
                                })}
                              </span>
                            </div>
                          </td>

                          {/* Notes */}
                          <td className="py-4 px-6 max-w-[200px]">
                            <p className="text-vesmet-gray italic line-clamp-2" title={b.notes}>
                              {b.notes ? `"${b.notes}"` : '-'}
                            </p>
                          </td>

                          {/* Created At */}
                          <td className="py-4 px-6 text-vesmet-gray whitespace-nowrap">
                            <span>
                              {new Date(b.createdAt).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'short',
                                year: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="py-4 px-6 whitespace-nowrap">
                            <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border-[0.5px] ${
                              b.status === 'Pending'
                                ? 'bg-yellow-50 text-yellow-600 border-yellow-500/20'
                                : b.status === 'Dihubungi'
                                ? 'bg-blue-50 text-blue-600 border-blue-500/20'
                                : 'bg-green-50 text-green-600 border-green-500/20'
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${
                                b.status === 'Pending' ? 'bg-yellow-500' : b.status === 'Dihubungi' ? 'bg-blue-500' : 'bg-green-500'
                              }`} />
                              <span>{b.status}</span>
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center space-x-1.5">
                              {/* WhatsApp Direct */}
                              <a
                                href={`https://wa.me/${b.phone.replace(/^0/, '62')}?text=Halo%20${encodeURIComponent(b.name)},%20saya%20advisor%20dari%20VESMET%20Surabaya%20terkait%20jadwal%20booking%20test%20ride%20Vespa%20${encodeURIComponent(b.model)}%20pada%20tanggal%20${encodeURIComponent(new Date(b.preferredDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }))}...`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 border-[0.5px] border-green-500/30 text-green-600 rounded bg-green-50/50 hover:bg-green-600 hover:text-white transition-all duration-300"
                                title="Hubungi WhatsApp"
                              >
                                <MessageSquare size={13} />
                              </a>

                              {/* Status Buttons */}
                              <button
                                onClick={() => handleUpdateBookingStatus(b.id, 'Dihubungi')}
                                className="px-2 py-1 text-[10px] border-[0.5px] border-blue-500/30 text-blue-600 rounded bg-blue-50/50 hover:bg-blue-600 hover:text-white transition-all duration-300 disabled:opacity-40"
                              >
                                Dihubungi
                              </button>
                              <button
                                onClick={() => handleUpdateBookingStatus(b.id, 'Selesai')}
                                className="p-1 border-[0.5px] border-green-500/30 text-green-600 rounded bg-green-50/50 hover:bg-green-600 hover:text-white transition-all duration-300 disabled:opacity-40"
                                title="Tandai Selesai"
                              >
                                <CheckCircle size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS CMS */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Control Strip */}
            <div className="bg-white border-[0.5px] border-vesmet-gray/30 p-5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative max-w-md w-full">
                <input
                  type="text"
                  placeholder="Cari Vespa berdasarkan nama, kategori, warna..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full font-dmsans text-xs bg-vesmet-bg border-[0.5px] border-vesmet-gray/30 rounded pl-10 pr-4 py-3 outline-none focus:border-vesmet-dark transition-colors duration-300"
                />
                <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-vesmet-gray">
                  <Compass size={14} />
                </span>
              </div>

              <button
                onClick={handleAddProductClick}
                className="flex items-center justify-center space-x-1.5 bg-vesmet-dark hover:bg-vesmet-red text-white px-5 py-3 rounded-full font-dmsans text-xs font-bold transition-all duration-300 shrink-0"
              >
                <Plus size={14} />
                <span>Tambah Unit Vespa</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white border-[0.5px] border-vesmet-gray/30 rounded-lg overflow-hidden shadow-sm">
              {productsLoading ? (
                <div className="py-20 text-center font-dmsans text-sm text-vesmet-gray">
                  Sedang memuat katalog Vespa...
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="py-20 text-center font-dmsans text-sm text-vesmet-gray">
                  Katalog kosong atau tidak ada produk yang cocok dengan pencarian.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-dmsans">
                    <thead>
                      <tr className="bg-vesmet-dark text-white uppercase text-[10px] tracking-wider border-b-[0.5px] border-vesmet-gray/20">
                        <th className="py-4 px-6 font-bold">Visual</th>
                        <th className="py-4 px-6 font-bold">Nama Model</th>
                        <th className="py-4 px-6 font-bold">Kategori & Tahun</th>
                        <th className="py-4 px-6 font-bold">Harga OTR</th>
                        <th className="py-4 px-6 font-bold">Warna</th>
                        <th className="py-4 px-6 font-bold">Spesifikasi Utama</th>
                        <th className="py-4 px-6 font-bold text-center">Tindakan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-[0.5px] divide-vesmet-gray/20">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-vesmet-bg/30 transition-colors duration-200">
                          {/* Mini visual color */}
                          <td className="py-4 px-6">
                            <div
                              className="h-10 w-16 border-[0.5px] border-vesmet-gray/30 rounded-md flex items-center justify-center"
                              style={{ backgroundColor: '#ECE8E4' }}
                            >
                              <div
                                className="h-5 w-5 rounded-full border-[0.5px] border-vesmet-dark/20"
                                style={{ backgroundColor: p.colorHex }}
                                title={p.colorName}
                              />
                            </div>
                          </td>

                          {/* Name & Tagline */}
                          <td className="py-4 px-6 space-y-1">
                            <p className="font-bold text-vesmet-dark text-sm">{p.name}</p>
                            <p className="text-vesmet-gray text-[10px] italic">{p.tagline || '-'}</p>
                          </td>

                          {/* Category & Year */}
                          <td className="py-4 px-6">
                            <span className="px-2 py-0.5 border-[0.5px] border-vesmet-gray/30 rounded text-[9px] uppercase font-bold text-vesmet-dark bg-vesmet-bg">
                              {p.category}
                            </span>
                            <p className="text-vesmet-gray mt-1 text-[10px]">Tahun {p.year}</p>
                          </td>

                          {/* Price */}
                          <td className="py-4 px-6 font-bold text-vesmet-red text-sm whitespace-nowrap">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p.price)}
                          </td>

                          {/* Color */}
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-1.5">
                              <span className="h-2.5 w-2.5 rounded-full inline-block border-[0.5px] border-vesmet-dark/10" style={{ backgroundColor: p.colorHex }} />
                              <span className="font-medium">{p.colorName}</span>
                            </div>
                            <span className="text-[10px] text-vesmet-gray">{p.colorHex}</span>
                          </td>

                          {/* Specs summary */}
                          <td className="py-4 px-6 text-vesmet-gray max-w-[200px] leading-relaxed">
                            <p className="line-clamp-2">
                              {p.engine ? `${p.engine} | ` : ''}
                              {p.capacity ? `${p.capacity} | ` : ''}
                              {p.transmission || ''}
                            </p>
                          </td>

                          {/* Action CRUD buttons */}
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center space-x-2">
                              {/* Edit Button */}
                              <button
                                onClick={() => handleEditProductClick(p)}
                                className="p-2 border-[0.5px] border-vesmet-dark/30 text-vesmet-dark rounded bg-white hover:bg-vesmet-dark hover:text-white transition-all duration-300"
                                title="Edit Varian Vespa"
                              >
                                <Edit size={12} />
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-2 border-[0.5px] border-vesmet-red/30 text-vesmet-red rounded bg-red-50/50 hover:bg-vesmet-red hover:text-white transition-all duration-300"
                                title="Hapus Vespa"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* PRODUCT CREATION/UPDATE MODAL DIALOG */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProductModalOpen(false)}
              className="absolute inset-0 bg-vesmet-dark/50 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[650px] bg-vesmet-bg text-vesmet-dark border-[0.5px] border-vesmet-gray/30 p-6 md:p-8 rounded-lg shadow-2xl z-10 overflow-y-auto max-h-[90vh]"
            >
              {/* Close Icon */}
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="absolute top-4 right-4 text-vesmet-dark/60 hover:text-vesmet-red transition-colors duration-300 p-1"
              >
                <X size={20} />
              </button>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bebas text-3xl tracking-wider uppercase border-b-[0.5px] border-vesmet-gray/20 pb-2">
                    {editingProduct ? 'Perbarui Varian Vespa' : 'Tambah Unit Vespa Baru'}
                  </h3>
                  <p className="font-dmsans text-xs text-vesmet-gray mt-1">
                    Silakan isi data spesifikasi teknis dan tampilan warna unit dengan teliti.
                  </p>
                </div>

                <form onSubmit={handleProductSubmit} className="space-y-4 font-dmsans text-xs">
                  {/* Name and Price Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Nama Model Vespa *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Vespa Sprint S 150"
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none focus:border-vesmet-red"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Harga OTR Surabaya (Rp) *
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="Contoh: 41000000"
                        value={prodPrice}
                        onChange={(e) => setProdPrice(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none focus:border-vesmet-red"
                      />
                    </div>
                  </div>

                  {/* Category, Year, and Color Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Kategori *
                      </label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none focus:border-vesmet-red"
                      >
                        <option value="TOURING">TOURING</option>
                        <option value="URBAN">URBAN</option>
                        <option value="SPORT">SPORT</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Tahun Model *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodYear}
                        onChange={(e) => setProdYear(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Warna Utama (Nama) *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Sage Green"
                        value={prodColorName}
                        onChange={(e) => setProdColorName(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none focus:border-vesmet-red"
                      />
                    </div>
                  </div>

                  {/* Hex Color & Engine & Capacity */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Hex Warna (untuk Visualizer) *
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="color"
                          value={prodColorHex}
                          onChange={(e) => setProdColorHex(e.target.value)}
                          className="h-8 w-10 border-[0.5px] border-vesmet-gray/30 rounded p-0 bg-transparent cursor-pointer shrink-0"
                        />
                        <input
                          type="text"
                          required
                          placeholder="#8FA89B"
                          value={prodColorHex}
                          onChange={(e) => setProdColorHex(e.target.value)}
                          className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none focus:border-vesmet-red text-center"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Tipe Mesin (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="i-get, Single Cylinder"
                        value={prodEngine}
                        onChange={(e) => setProdEngine(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Kapasitas Mesin (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="154.8 cc"
                        value={prodCapacity}
                        onChange={(e) => setProdCapacity(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  {/* Transmission and Tagline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Transmisi
                      </label>
                      <input
                        type="text"
                        value={prodTransmission}
                        onChange={(e) => setProdTransmission(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Tagline Promosi (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Estetika Abadi untuk Jalanan Kota"
                        value={prodTagline}
                        onChange={(e) => setProdTagline(e.target.value)}
                        className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                      Deskripsi Unit (Opsional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Masukkan narasi promosi unit di sini..."
                      value={prodDescription}
                      onChange={(e) => setProdDescription(e.target.value)}
                      className="w-full bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3 py-2 outline-none resize-none"
                    />
                  </div>

                  {/* Tech Specs JSON */}
                  <div>
                    <label className="block font-bold uppercase tracking-wider text-vesmet-dark mb-1 flex items-center">
                      <FileText size={12} className="mr-1 text-vesmet-red" />
                      Spesifikasi Teknis Lengkap (JSON Format)
                    </label>
                    <textarea
                      rows={6}
                      value={prodSpecsText}
                      onChange={(e) => setProdSpecsText(e.target.value)}
                      className="w-full bg-white font-mono text-[11px] border-[0.5px] border-vesmet-gray/30 rounded p-3 outline-none"
                    />
                    <p className="text-[10px] text-vesmet-gray mt-1">
                      *Format wajib berupa JSON object key-value. Pastikan tanda kutip ganda terpasang dengan benar.
                    </p>
                  </div>

                  {/* Error and Actions */}
                  {formError && (
                    <div className="p-3 bg-vesmet-red/10 border-[0.5px] border-vesmet-red/20 text-vesmet-red rounded">
                      {formError}
                    </div>
                  )}

                  <div className="flex items-center justify-end space-x-3 pt-2 border-t-[0.5px] border-vesmet-gray/20">
                    <button
                      type="button"
                      onClick={() => setIsProductModalOpen(false)}
                      className="px-6 py-3 border-[0.5px] border-vesmet-dark/30 hover:border-vesmet-dark rounded-full font-bold uppercase tracking-wider text-[10px]"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="px-8 py-3 bg-vesmet-dark text-white rounded-full font-bold uppercase tracking-wider text-[10px] hover:bg-vesmet-red transition-all duration-300 disabled:opacity-50"
                    >
                      {formSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
