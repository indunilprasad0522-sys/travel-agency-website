'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format, isSameDay, parseISO } from 'date-fns';
import {
  Check, ChevronLeft, ChevronRight, Loader2,
  Calendar, User, Mail, Phone, MapPin,
  Clock, Tag, Star, ArrowRight, Sparkles, Navigation
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

type Step = 'destination' | 'date' | 'package' | 'details' | 'confirm' | 'success';

const stepInfo = [
  { id: 'destination', label: 'Destination', icon: Navigation },
  { id: 'date', label: 'Pick Date', icon: Calendar },
  { id: 'package', label: 'Package', icon: MapPin },
  { id: 'details', label: 'Your Info', icon: User },
  { id: 'confirm', label: 'Confirm', icon: Check },
];

function BookingForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<Step>('destination');
  const [selectedDestId, setSelectedDestId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [bookedDates, setBookedDates] = useState<Date[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  
  const [destinations, setDestinations] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];

  const currentStepIndex = stepInfo.findIndex(s => s.id === step);

  useEffect(() => {
    fetch('/api/destinations')
      .then(r => r.json())
      .then(data => {
        setDestinations(data);
        const destId = searchParams.get('destinationId');
        const pkgId = searchParams.get('packageId');
        
        if (destId) {
          const dId = parseInt(destId);
          if (data.find((d: any) => d.id === dId)) {
            setSelectedDestId(dId);
            setStep('date');
          }
        } else if (pkgId) {
          // If package is selected, we need to find its destination first
          // This will be handled after packages are fetched
        }
      });
      
    fetch('/api/packages')
      .then(r => r.json())
      .then(pkgs => {
        setPackages(pkgs);
        const pkgId = searchParams.get('packageId');
        if (pkgId) {
          const pId = parseInt(pkgId);
          const pkg = pkgs.find((p: any) => p.id === pId);
          if (pkg) {
            setSelectedPackage(pkg);
            setSelectedDestId(pkg.destinationId);
            setStep('date');
          }
        }
      });
      
    fetch('/api/bookings')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setBookedDates(data.map((b: any) => parseISO(b.bookingDate)));
      });
      
    fetch('/api/packages')
      .then(r => r.json())
      .then(setPackages);
  }, [searchParams]);

  const handleNext = () => {
    if (step === 'destination' && selectedDestId) setStep('date');
    else if (step === 'date' && selectedDate) setStep('package');
    else if (step === 'package' && selectedPackage) setStep('details');
    else if (step === 'details') setStep('confirm');
  };
  
  const handleBack = () => {
    if (step === 'date') setStep('destination');
    else if (step === 'package') setStep('date');
    else if (step === 'details') setStep('package');
    else if (step === 'confirm') setStep('details');
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          packageId: selectedPackage.id,
          bookingDate: format(selectedDate!, 'yyyy-MM-dd'),
        }),
      });
      if (res.ok) setStep('success');
    } catch { alert("Something went wrong"); }
    finally { setLoading(false); }
  };

  const isBooked = (day: Date) => bookedDates.some(d => isSameDay(d, day));
  
  // Filter packages based on selected destination
  const filteredPackages = packages.filter(p => p.destinationId === selectedDestId);

  return (
    <div className="max-w-5xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
        >
          <Sparkles className="w-3 h-3" /> Premium Booking
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-10"
        >
          {t.planTrip}
        </motion.h1>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-0">
          {stepInfo.map((s, i) => {
            const Icon = s.icon;
            const isDone = i < currentStepIndex;
            const isCurrent = i === currentStepIndex;
            return (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500 font-bold text-sm",
                    isDone ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" :
                    isCurrent ? "bg-emerald-50 border-2 border-emerald-500 text-emerald-600" :
                    "bg-slate-100 border border-slate-200 text-slate-400"
                  )}>
                    {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={cn(
                    "text-xs font-bold hidden md:block",
                    isCurrent ? "text-emerald-600" : isDone ? "text-emerald-500" : "text-slate-400"
                  )}>
                    {s.label}
                  </span>
                </div>
                {i < stepInfo.length - 1 && (
                  <div className={cn(
                    "h-[2px] w-8 md:w-16 mx-2 mb-5 rounded-full transition-all duration-500",
                    i < currentStepIndex ? "bg-emerald-500" : "bg-slate-200"
                  )} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content card */}
      <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">

          {/* STEP 1: Destination */}
          {step === 'destination' && (
            <motion.div
              key="destination"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 md:p-14"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <Navigation className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Select Destination</h2>
                  <p className="text-slate-500 text-sm font-medium">Where would you like to go?</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {destinations.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDestId(d.id)}
                    className={cn(
                      "relative text-left rounded-2xl border-2 transition-all duration-300 overflow-hidden group p-2",
                      selectedDestId === d.id
                        ? "border-emerald-500 bg-emerald-50 shadow-xl shadow-emerald-500/20"
                        : "border-slate-100 bg-white hover:border-emerald-200 hover:bg-slate-50"
                    )}
                  >
                    {selectedDestId === d.id && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center z-10 shadow-md">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3">
                      <Image src={d.imageUrl} alt={d.name} width={400} height={300} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="px-2 pb-2">
                      <h3 className="font-black text-slate-900 text-lg">{d.name}</h3>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{d.location}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-end mt-10">
                <button
                  onClick={handleNext}
                  disabled={!selectedDestId}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  {t.next} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Date */}
          {step === 'date' && (
            <motion.div
              key="date"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 md:p-14"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{t.selectDate}</h2>
                  <p className="text-slate-500 text-sm font-medium">Choose your preferred travel date</p>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-10 items-start">
                {/* Calendar */}
                <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-4 shadow-sm w-full max-w-sm mx-auto lg:mx-0">
                  <style>{`
                    .rdp { margin: 0; }
                    .rdp-month { width: 100%; }
                    .rdp-table { width: 100%; }
                    .rdp-caption_label { font-weight: 800; font-size: 1.1rem; }
                    .rdp-nav_button { color: #64748b; }
                    .rdp-nav_button:hover { background: #ecfdf5; color: #10b981; }
                    .rdp-head_cell { color: #94a3b8; font-size: 12px; font-weight: 800; text-transform: uppercase; }
                    .rdp-day { font-weight: 700; border-radius: 12px; color: #334155; }
                    .rdp-day:hover:not([disabled]) { background: #ecfdf5 !important; color: #10b981 !important; }
                    .rdp-day_selected { background: #10b981 !important; color: white !important; box-shadow: 0 4px 14px rgba(16,185,129,0.4); }
                    .rdp-day_disabled { color: #cbd5e1 !important; }
                    .rdp-day_today { border: 2px solid #10b981; color: #10b981; }
                  `}</style>
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={[{ before: new Date() }, isBooked]}
                    modifiers={{ booked: isBooked }}
                    modifiersClassNames={{ booked: 'rdp-day_booked' }}
                  />
                </div>

                {/* Info panel */}
                <div className="flex-1 space-y-5">
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600 font-bold">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full" /> Available
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 font-bold">
                      <div className="w-3 h-3 bg-red-500 rounded-full" /> Booked
                    </div>
                  </div>

                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6"
                    >
                      <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-2">Selected Date</p>
                      <p className="text-slate-900 font-black text-2xl">{format(selectedDate, 'MMMM d, yyyy')}</p>
                      <p className="text-slate-500 font-bold text-sm mt-1">{format(selectedDate, 'EEEE')}</p>
                    </motion.div>
                  )}
                  
                  {destinations.find(d => d.id === selectedDestId) && (
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Destination</p>
                      <div className="flex items-center gap-3">
                        <Navigation className="w-5 h-5 text-emerald-500" />
                        <span className="font-bold text-slate-900">{destinations.find(d => d.id === selectedDestId)?.name}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between mt-10 border-t border-slate-100 pt-8">
                <button onClick={handleBack} className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors">
                  <ChevronLeft className="w-5 h-5" /> {t.back}
                </button>
                <button
                  onClick={handleNext}
                  disabled={!selectedDate}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  {t.next} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Package */}
          {step === 'package' && (
            <motion.div
              key="package"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 md:p-14"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{t.popularTours}</h2>
                  <p className="text-slate-500 text-sm font-medium">Select your perfect experience for this destination</p>
                </div>
              </div>

              {filteredPackages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredPackages.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPackage(p)}
                      className={cn(
                        "relative text-left p-2 rounded-2xl border-2 transition-all duration-300 overflow-hidden group",
                        selectedPackage?.id === p.id
                          ? "border-emerald-500 bg-emerald-50 shadow-xl shadow-emerald-500/20"
                          : "border-slate-100 bg-white hover:border-emerald-200 hover:bg-slate-50"
                      )}
                    >
                      {selectedPackage?.id === p.id && (
                        <div className="absolute top-4 right-4 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center z-10">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-slate-100 relative">
                        <Image src={p.imageUrl} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="px-3 pb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {p.duration}
                          </span>
                        </div>
                        <h3 className="font-black text-slate-900 text-lg leading-tight mb-2">{p.name}</h3>
                        <p className="text-emerald-600 font-black text-xl">
                          <span className="text-slate-400 text-sm font-bold">From </span>${p.price}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-slate-500 font-bold mb-4">No packages currently available for this destination.</p>
                  <button onClick={handleBack} className="text-emerald-600 font-bold underline">Go back and choose another destination</button>
                </div>
              )}

              <div className="flex justify-between mt-10 border-t border-slate-100 pt-8">
                <button onClick={handleBack} className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors">
                  <ChevronLeft className="w-5 h-5" /> {t.back}
                </button>
                <button
                  onClick={handleNext}
                  disabled={!selectedPackage}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  {t.next} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Details */}
          {step === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 md:p-14"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <User className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Your Information</h2>
                  <p className="text-slate-500 text-sm font-medium">Fill in your details to complete the booking</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  {[
                    { key: 'name', label: t.name, icon: User, type: 'text', placeholder: 'John Doe' },
                    { key: 'email', label: t.email, icon: Mail, type: 'email', placeholder: 'john@example.com' },
                    { key: 'phone', label: t.phone, icon: Phone, type: 'tel', placeholder: '+94 77 123 4567' },
                  ].map(({ key, label, icon: Icon, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{label}</label>
                      <div className="relative">
                        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />
                        <input
                          type={type}
                          value={formData[key as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                          placeholder={placeholder}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-900 pl-12 pr-4 py-4 rounded-2xl outline-none transition-all font-bold placeholder:font-medium placeholder:text-slate-400 shadow-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary card */}
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 h-fit space-y-5 shadow-sm">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Booking Summary</p>
                  <div>
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-4 shadow-sm">
                      <Image src={selectedPackage?.imageUrl} alt="" fill className="object-cover" />
                    </div>
                    <h4 className="text-slate-900 font-black text-xl">{selectedPackage?.name}</h4>
                    <p className="text-emerald-600 text-sm mt-1 flex items-center gap-1 font-bold">
                      <Clock className="w-4 h-4" /> {selectedPackage?.duration}
                    </p>
                  </div>
                  <div className="border-t border-slate-200 pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500 font-bold">Date</span>
                      <span className="text-slate-900 font-black">{selectedDate && format(selectedDate, 'MMM d, yyyy')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold text-sm">Total</span>
                      <span className="text-emerald-600 font-black text-2xl">${selectedPackage?.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-10 border-t border-slate-100 pt-8">
                <button onClick={handleBack} className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors">
                  <ChevronLeft className="w-5 h-5" /> {t.back}
                </button>
                <button
                  onClick={handleNext}
                  disabled={!formData.name || !formData.email || !formData.phone}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  {t.next} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Confirm */}
          {step === 'confirm' && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 md:p-14"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Confirm Your Booking</h2>
                  <p className="text-slate-500 text-sm font-medium">Review all details before confirming</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                  <div className="relative w-full aspect-video">
                    <Image src={selectedPackage?.imageUrl} alt="" fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-slate-900 font-black text-xl mb-3">{selectedPackage?.name}</h3>
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {selectedPackage?.duration}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Booking Details</p>
                    {[
                      { label: 'Date', value: selectedDate ? format(selectedDate, 'MMMM d, yyyy') : '' },
                      { label: 'Name', value: formData.name },
                      { label: 'Email', value: formData.email },
                      { label: 'Phone', value: formData.phone },
                    ].map(item => (
                      <div key={item.label} className="flex justify-between items-center border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                        <span className="text-slate-500 font-bold text-sm">{item.label}</span>
                        <span className="text-slate-900 font-black text-sm">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 shadow-sm">
                    <p className="text-emerald-600/60 text-xs font-bold uppercase tracking-widest mb-2">Total Amount</p>
                    <p className="text-emerald-600 font-black text-4xl">${selectedPackage?.price}</p>
                    <p className="text-emerald-700 text-sm mt-1 font-bold">Per person, all inclusive</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-10 border-t border-slate-100 pt-8">
                <button onClick={handleBack} className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors">
                  <ChevronLeft className="w-5 h-5" /> {t.back}
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Check className="w-5 h-5" />}
                  {t.confirmBooking}
                </button>
              </div>
            </motion.div>
          )}

          {/* SUCCESS */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-14 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                className="w-24 h-24 bg-emerald-500 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-emerald-500/40"
              >
                <Check className="w-12 h-12" />
              </motion.div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">{t.success}</h2>
              <p className="text-slate-500 mb-10 max-w-sm mx-auto text-lg font-medium">{t.bookingConfirmed}</p>
              <button
                onClick={() => window.location.href = '/'}
                className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg"
              >
                Return Home
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

export default function BookingClient() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4 md:px-6 relative overflow-hidden">
      {/* BG decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <Suspense fallback={<div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>}>
        <BookingForm />
      </Suspense>
    </div>
  );
}
