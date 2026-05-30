'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { VESPA_MODELS } from '@/data/vespas';

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [notes, setNotes] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        if (customEvent.detail.model) {
          // Find if it's the exact model id or name, match it
          const matched = VESPA_MODELS.find(
            m => m.id === customEvent.detail.model || m.name === customEvent.detail.model
          );
          setSelectedModel(matched ? matched.name : customEvent.detail.model);
        } else {
          setSelectedModel(VESPA_MODELS[0].name);
        }
      }
      setSuccess(false);
      setError('');
      setIsOpen(true);
    };

    window.addEventListener('open-booking-modal', handleOpen);
    return () => window.removeEventListener('open-booking-modal', handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !preferredDate || !selectedModel) {
      setError('Mohon lengkapi semua kolom wajib.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          preferred_date: preferredDate,
          model: selectedModel,
          notes,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setName('');
        setPhone('');
        setEmail('');
        setPreferredDate('');
        setNotes('');
      } else {
        setError(data.error || 'Terjadi kesalahan saat mengirim pengajuan.');
      }
    } catch (err) {
      console.error(err);
      setError('Koneksi internet bermasalah. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-vesmet-dark/50 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[500px] bg-vesmet-bg text-vesmet-dark border-[0.5px] border-vesmet-gray/30 p-6 md:p-8 rounded-lg shadow-2xl z-10 overflow-hidden"
          >
            
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-vesmet-dark/60 hover:text-vesmet-red transition-colors duration-300 p-1"
            >
              <X size={20} />
            </button>

            {success ? (
              // Success Screen
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-8 space-y-4"
              >
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 border-[0.5px] border-green-500/20">
                  <Check size={32} />
                </div>
                <h3 className="font-bebas text-3xl tracking-wider uppercase text-vesmet-dark">
                  Pemesanan Terkirim!
                </h3>
                <p className="font-dmsans text-sm text-vesmet-gray max-w-[360px]">
                  Terima kasih sudah memesan jadwal Test Ride di VESMET Surabaya. Tim sales representative kami akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal.
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark px-8 py-3.5 rounded-full hover:bg-vesmet-red transition-colors duration-300 w-full mt-4"
                >
                  Tutup Dialog
                </button>
              </motion.div>
            ) : (
              // Form Screen
              <div className="space-y-5">
                <div>
                  <h2 className="font-bebas text-3xl tracking-wider uppercase">
                    Formulir Test Ride & Booking
                  </h2>
                  <p className="font-dmsans text-xs text-vesmet-gray mt-1">
                    Dapatkan penawaran terbaik atau jadwalkan sesi test ride Anda di Surabaya.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Name Input */}
                  <div>
                    <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300"
                    />
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Phone Input */}
                    <div>
                      <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Contoh: 08123456789"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300"
                      />
                    </div>
                    {/* Email Input */}
                    <div>
                      <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Contoh: nama@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Vespa Model & Preferred Date Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Vespa Model Dropdown */}
                    <div>
                      <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Pilihan Model *
                      </label>
                      <select
                        required
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300"
                      >
                        <option value="" disabled>
                          Pilih Model Vespa
                        </option>
                        {VESPA_MODELS.map((model) => (
                          <option key={model.id} value={model.name}>
                            {model.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Date Input */}
                    <div>
                      <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                        Tanggal Pilihan *
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label className="block font-dmsans text-[10px] font-bold uppercase tracking-wider text-vesmet-dark mb-1">
                      Catatan Tambahan (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Tambahkan pesan atau instruksi tambahan..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full font-dmsans text-xs bg-white border-[0.5px] border-vesmet-gray/30 rounded px-3.5 py-2.5 outline-none focus:border-vesmet-red transition-colors duration-300 resize-none"
                    />
                  </div>

                  {/* Error Notification */}
                  {error && (
                    <div className="p-2.5 text-xs bg-vesmet-red/10 border-[0.5px] border-vesmet-red/20 text-vesmet-red rounded">
                      {error}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark py-4 rounded-full hover:bg-vesmet-red transition-colors duration-300 mt-2 disabled:bg-vesmet-gray/40 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Sedang Mengirim...' : 'Booking Sesi Sekarang'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
