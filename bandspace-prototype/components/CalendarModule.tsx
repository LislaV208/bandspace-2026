import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, MapPin, Clock, 
  AlignJustify, Grid3X3, X, CheckCircle2, FileText,
  Mic2, Guitar, Tv, Bus, Save, Loader2, XCircle,
  Camera, Package, Radio, Trash2, AlertTriangle
} from 'lucide-react';
import { CalendarEvent, EventCategory } from '../types';
import { useData } from '../context/DataContext';

// --- HELPER COMPONENTS ---

const AnimationStyles = () => (
  <style>{`
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    @keyframes fadeInScale {
      from { opacity: 0; transform: scale(0.96) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes fadeOutScale {
      from { opacity: 1; transform: scale(1) translateY(0); }
      to { opacity: 0; transform: scale(0.96) translateY(8px); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    
    .animate-slide-in-right {
      animation: slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-slide-out-right {
      animation: slideOutRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-fade-in-scale {
      animation: fadeInScale 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-fade-out-scale {
      animation: fadeOutScale 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-fade-in {
      animation: fadeIn 0.25s ease-out forwards;
    }
    .animate-fade-out {
      animation: fadeOut 0.25s ease-out forwards;
    }
  `}</style>
);

const StatusBadge: React.FC<{ status: CalendarEvent['status'] }> = ({ status }) => {
  const styles = {
    confirmed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    unconfirmed: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };
  
  const labels = {
    confirmed: 'Potwierdzony',
    unconfirmed: 'Niepotwierdzony',
  };

  return (
    <div className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wide w-fit ${styles[status]}`}>
      {labels[status]}
    </div>
  );
};

const Toast: React.FC<{ message: string; type: 'success' | 'error'; onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border animate-in slide-in-from-bottom-5 fade-in duration-300 ${
      type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
    }`}>
      {type === 'error' ? <XCircle size={24} /> : <CheckCircle2 size={24} />}
      <div>
        <h4 className="font-bold text-sm">{type === 'error' ? 'Błąd' : 'Sukces'}</h4>
        <p className="text-sm opacity-90">{message}</p>
      </div>
      <button onClick={onClose} className="ml-4 hover:opacity-70"><X size={18} /></button>
    </div>
  );
};

// --- DELETE CONFIRMATION MODAL ---

interface DeleteConfirmationModalProps {
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ onClose, onConfirm }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 250);
  };

  const handleConfirm = async () => {
    setIsDeleting(true);
    await onConfirm();
    setIsDeleting(false);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div 
         className={`absolute inset-0 bg-black/70 backdrop-blur-sm ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`} 
         onClick={handleClose} 
      />
      <div className={`relative w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl p-6 ${isClosing ? 'animate-fade-out-scale' : 'animate-fade-in-scale'}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
             <AlertTriangle size={24} className="text-red-500" />
          </div>
          <div>
             <h3 className="text-lg font-bold text-white">Usunąć wydarzenie?</h3>
             <p className="text-slate-400 text-sm">Tej operacji nie można cofnąć.</p>
          </div>
        </div>
        
        <div className="flex gap-3 justify-end mt-6">
          <button 
             onClick={handleClose}
             disabled={isDeleting}
             className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors"
          >
             Anuluj
          </button>
          <button 
             onClick={handleConfirm}
             disabled={isDeleting}
             className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
          >
             {isDeleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
             {isDeleting ? 'Usuwanie...' : 'Usuń'}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- ADD/EDIT EVENT MODAL ---

interface AddEventModalProps {
  initialData?: CalendarEvent | null;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
}

const AddEventModal: React.FC<AddEventModalProps> = ({ initialData, onClose, onSave }) => {
  const [eventType, setEventType] = useState<EventCategory>('Koncert');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [timeStart, setTimeStart] = useState('');
  const [status, setStatus] = useState<CalendarEvent['status']>('confirmed');
  const [notes, setNotes] = useState('');

  // Initialize form with data if editing
  useEffect(() => {
    if (initialData) {
       setEventType(initialData.type);
       setTitle(initialData.title || '');
       setVenue(initialData.venue);
       // Date formatting helper for input[type="date"]
       const dateStr = initialData.date.toISOString().split('T')[0];
       setDate(dateStr);
       setTimeStart(initialData.timeStart || '');
       setStatus(initialData.status);
       setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 250); 
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Include ID if editing
    await onSave({ 
       id: initialData?.id,
       title, venue, date, timeStart, status, notes, type: eventType 
    });
    setIsSubmitting(false);
  };

  const eventTypes: { id: EventCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'Koncert', label: 'Koncert', icon: <Mic2 size={16} /> },
    { id: 'Próba', label: 'Próba', icon: <Guitar size={16} /> },
    { id: 'Transport', label: 'Transport', icon: <Bus size={16} /> },
    { id: 'Studio', label: 'Studio', icon: <Radio size={16} /> },
    { id: 'Teledysk / Foto', label: 'Teledysk / Foto', icon: <Camera size={16} /> },
    { id: 'Inne', label: 'Inne', icon: <Package size={16} /> },
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
       {/* Backdrop */}
       <div 
         className={`absolute inset-0 bg-black/70 backdrop-blur-sm ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`} 
         onClick={handleClose} 
       />

       {/* Modal Window */}
       <div className={`relative w-full max-w-2xl bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${isClosing ? 'animate-fade-out-scale' : 'animate-fade-in-scale'}`}>
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 bg-[#0B1120]">
             <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-bold text-white">
                  {initialData ? 'Edytuj Wydarzenie' : 'Nowe Wydarzenie'}
                </h2>
                <button onClick={handleClose} className="text-slate-400 hover:text-white transition-colors">
                   <X size={24} />
                </button>
             </div>

             {/* Categories */}
             <div className="flex flex-wrap gap-2">
                {eventTypes.map((type) => (
                   <button
                      key={type.id}
                      type="button"
                      onClick={() => setEventType(type.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200
                        ${eventType === type.id 
                          ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_10px_-3px_rgba(6,182,212,0.3)]' 
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }
                      `}
                   >
                      {type.icon}
                      {type.label.toUpperCase()}
                   </button>
                ))}
             </div>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#0F172A]">
             
             {/* Nazwa */}
             <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Nazwa <span className="text-slate-600 text-xs ml-1">(opcjonalne)</span></label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="np. Dni Ziemniaka" 
                  className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
             </div>

             {/* Miejsce */}
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Miejsce <span className="text-red-400">*</span></label>
                <div className="relative">
                   <input 
                     required
                     type="text" 
                     value={venue}
                     onChange={(e) => setVenue(e.target.value)}
                     placeholder="np. Klub Stary Klasztor" 
                     className="w-full bg-[#1E293B] border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                   />
                   <MapPin size={18} className="absolute left-3 top-3 text-slate-500" />
                </div>
             </div>

             {/* Data i Godzina */}
             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-300 mb-1.5">Data <span className="text-red-400">*</span></label>
                   <input 
                     required
                     type="date" 
                     value={date}
                     onChange={(e) => setDate(e.target.value)}
                     className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all [color-scheme:dark]"
                   />
                </div>
                
                <div>
                   <label className="block text-sm font-medium text-slate-400 mb-1.5">Godzina <span className="text-slate-600 text-xs ml-1">(opcjonalne)</span></label>
                   <input 
                     type="time" 
                     value={timeStart}
                     onChange={(e) => setTimeStart(e.target.value)}
                     className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all [color-scheme:dark]"
                   />
                </div>
             </div>

             {/* Status */}
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
                <div className="grid grid-cols-2 gap-3">
                   <button
                     type="button"
                     onClick={() => setStatus('confirmed')}
                     className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all
                        ${status === 'confirmed' 
                           ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' 
                           : 'bg-[#1E293B] border-slate-700 text-slate-400 hover:bg-slate-800'
                        }
                     `}
                   >
                      <CheckCircle2 size={16} /> Potwierdzony
                   </button>
                   <button
                     type="button"
                     onClick={() => setStatus('unconfirmed')}
                     className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all
                        ${status === 'unconfirmed' 
                           ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' 
                           : 'bg-[#1E293B] border-slate-700 text-slate-400 hover:bg-slate-800'
                        }
                     `}
                   >
                      <div className="w-4 h-4 rounded-full border-2 border-current border-dashed" /> Niepotwierdzony
                   </button>
                </div>
             </div>

             {/* Notes */}
             <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">Notatki <span className="text-slate-600 text-xs ml-1">(opcjonalne)</span></label>
                <textarea 
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dodatkowe informacje..."
                  className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none text-sm"
                />
             </div>
          </form>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-800 bg-[#0B1120] flex justify-end gap-3">
             <button 
               type="button" 
               onClick={handleClose}
               disabled={isSubmitting}
               className="px-6 py-2.5 text-slate-400 hover:text-white font-medium text-sm transition-colors disabled:opacity-50"
             >
                Anuluj
             </button>
             <button 
               onClick={handleSubmit}
               disabled={isSubmitting}
               className="flex items-center gap-2 px-8 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium text-sm transition-all shadow-lg shadow-cyan-900/20 disabled:opacity-70 disabled:cursor-not-allowed"
             >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                {isSubmitting ? 'Zapisz' : 'Zapisz wydarzenie'}
             </button>
          </div>
       </div>
    </div>
  );
};

// --- SIDE PANEL COMPONENT ---

interface SidePanelProps {
  event: CalendarEvent | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const SidePanel: React.FC<SidePanelProps> = ({ event, onClose, onEdit, onDelete }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setIsClosing(false);
  }, [event]);

  if (!event) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`} 
        onClick={handleClose}
      />
      <div className={`fixed inset-y-0 right-0 w-full md:w-[480px] bg-[#0F172A] border-l border-slate-800 shadow-2xl z-[60] flex flex-col ${isClosing ? 'animate-slide-out-right' : 'animate-slide-in-right'}`}>
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-[#0B1120]">
          <div className="pr-4">
            <div className="text-xs text-slate-400 uppercase font-bold mb-2 tracking-wider">Szczegóły wydarzenia</div>
            <h2 className="text-2xl font-bold text-white mb-1">{event.title || event.venue}</h2>
            {event.title && <div className="text-lg text-slate-300">{event.venue}</div>}
          </div>
          <button onClick={handleClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors shrink-0">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          <div className="flex items-center gap-4">
             <StatusBadge status={event.status} />
             <span className="text-slate-500 text-sm font-mono">{event.date.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock size={16} className="text-cyan-400" /> Czas i Miejsce
            </h3>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 space-y-3">
               {event.timeStart ? (
                  <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Godzina rozpoczęcia</span>
                      <span className="text-white font-mono font-medium">{event.timeStart}</span>
                  </div>
               ) : (
                  <div className="text-sm text-slate-500 italic">Nie podano godziny</div>
               )}
               
               <div className="pt-3 border-t border-slate-700/50">
                  <div className="flex items-start gap-2 text-sm">
                      <MapPin size={16} className="text-slate-500 mt-0.5 shrink-0" />
                      <span className="text-slate-300">{event.venue}</span>
                  </div>
               </div>
            </div>
          </div>

          {event.notes ? (
               <div className="space-y-3">
                   <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                      <FileText size={16} className="text-cyan-400" /> Notatki
                   </h3>
                   <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {event.notes}
                   </div>
               </div>
          ) : (
               <div className="text-sm text-slate-500 italic border-t border-slate-800 pt-4">Brak dodatkowych notatek.</div>
          )}

        </div>
        
        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-[#0B1120] flex gap-3">
          <button 
             onClick={onEdit}
             className="flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
          >
              Edytuj
          </button>
          <button 
             onClick={onDelete}
             className="px-4 py-3 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/50 rounded-lg transition-all"
             title="Usuń wydarzenie"
          >
              <Trash2 size={20} />
          </button>
        </div>
      </div>
    </>
  );
};


// --- MAIN MODULE ---

export const CalendarModule: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useData();

  const [viewMode, setViewMode] = useState<'list' | 'month'>('list');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
  
  // Selection State
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  
  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Open modal for creating new
  const handleOpenCreate = () => {
    setEditingEvent(null);
    setIsAddModalOpen(true);
  };

  // Open modal for editing existing
  const handleOpenEdit = () => {
    if (selectedEvent) {
      setEditingEvent(selectedEvent);
      setIsAddModalOpen(true);
      setSelectedEvent(null);
    }
  };

  // Open delete confirmation
  const handleOpenDelete = () => {
    setIsDeleteModalOpen(true);
  };

  const handleSaveEvent = async (data: any) => {
    // Simulate API Call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (data.id) {
       // EDIT
       const updatedEvent = {
          ...data,
          date: new Date(data.date) 
       };
       updateEvent(updatedEvent);
       setToast({ type: 'success', message: 'Zaktualizowano wydarzenie' });
    } else {
       // CREATE
       const newEvent: CalendarEvent = {
          id: Math.random().toString(36).substr(2, 9),
          ...data,
          date: new Date(data.date)
       };
       addEvent(newEvent);
       setToast({ type: 'success', message: 'Dodano nowe wydarzenie' });
    }
    
    setIsAddModalOpen(false);
    setEditingEvent(null);
  };

  const handleDeleteEvent = async () => {
    if (!selectedEvent) return;
    
    // Simulate API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    deleteEvent(selectedEvent.id);
    setToast({ type: 'success', message: 'Wydarzenie usunięte' });
    setSelectedEvent(null);
    setIsDeleteModalOpen(false);
  };

  // --- VIEWS ---

  const ListView = () => (
    <div className="space-y-4">
      {events.map((evt) => {
        const isWeekend = [0, 6].includes(evt.date.getDay());
        const dayName = evt.date.toLocaleDateString('pl-PL', { weekday: 'short' }).toUpperCase();
        const dayNum = evt.date.getDate();

        return (
          <div 
            key={evt.id} 
            onClick={() => setSelectedEvent(evt)}
            className="group flex flex-col md:flex-row items-stretch bg-[#111827] border border-slate-800 hover:border-slate-600 rounded-xl overflow-hidden cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {/* Date Column */}
            <div className={`flex flex-col items-center justify-center p-4 w-full md:w-24 shrink-0 border-b md:border-b-0 md:border-r border-slate-800 bg-[#0F172A] ${isWeekend ? 'text-cyan-400' : 'text-slate-400'}`}>
                <span className="text-3xl font-bold leading-none">{dayNum}</span>
                <span className="text-xs font-bold tracking-wider mt-1">{dayName}</span>
            </div>

            {/* Content Column */}
            <div className="flex-1 p-5 flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
                        {evt.title || evt.venue}
                    </h3>
                </div>
                {evt.title && <div className="text-sm text-slate-400 mb-2 truncate">{evt.venue}</div>}
                
                <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider flex items-center gap-2">
                    {evt.type}
                </div>
            </div>

            {/* Time Column */}
            <div className="px-5 py-4 md:py-0 flex items-center md:justify-center w-full md:w-32 shrink-0 border-t md:border-t-0 md:border-l border-slate-800">
                {evt.timeStart ? (
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Clock size={14} className="text-slate-500" />
                        <span>{evt.timeStart}</span>
                    </div>
                ) : (
                    <span className="text-slate-600 text-xs">--:--</span>
                )}
            </div>

            {/* Status Column */}
            <div className="p-5 flex items-center justify-center w-full md:w-44 shrink-0 border-t md:border-t-0 md:border-l border-slate-800">
                <StatusBadge status={evt.status} />
            </div>
          </div>
        );
      })}
      {events.length === 0 && (
         <div className="text-center py-10 text-slate-500">
            Brak wydarzeń. Dodaj nowe!
         </div>
      )}
    </div>
  );

  const MonthView = () => {
      const daysInMonth = 31; 
      const startDayOffset = 4;
      
      const gridCells = [];
      for (let i = 0; i < startDayOffset - 1; i++) {
          gridCells.push(<div key={`empty-${i}`} className="h-32 bg-[#0B1120] border border-slate-800/50"></div>);
      }
      
      for (let day = 1; day <= daysInMonth; day++) {
          const currentDateObj = new Date(2026, 0, day);
          const dayEvents = events.filter(e => e.date.getDate() === day);
          const isWeekend = [0, 6].includes(currentDateObj.getDay());
          const isToday = day === 14; 

          gridCells.push(
            <div 
                key={day} 
                className={`h-32 border border-slate-800/50 p-2 flex flex-col gap-1 transition-colors hover:bg-slate-800/30
                    ${isWeekend ? 'bg-[#0f1522]' : 'bg-[#111827]'}
                    ${isToday ? 'bg-slate-800/80 ring-1 ring-inset ring-cyan-500/50' : ''}
                `}
            >
                <div className={`text-sm font-medium mb-1 flex justify-between items-start ${isWeekend ? 'text-slate-500' : 'text-slate-300'}`}>
                    <span className={isToday ? "bg-cyan-500 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs shadow-lg shadow-cyan-500/20" : ""}>
                        {day}
                    </span>
                </div>
                {dayEvents.map(evt => {
                    const pillColor = evt.status === 'confirmed' ? 'bg-emerald-500 text-white' : 
                                      'bg-amber-500/80 text-white';
                    return (
                        <div 
                            key={evt.id}
                            onClick={(e) => { e.stopPropagation(); setSelectedEvent(evt); }}
                            className={`text-[10px] px-2 py-1 rounded truncate font-medium cursor-pointer hover:brightness-110 shadow-sm ${pillColor}`}
                        >
                            {evt.title || evt.venue}
                        </div>
                    );
                })}
            </div>
          );
      }

      return (
          <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
              <div className="grid grid-cols-7 border-b border-slate-800 bg-[#0B1120]">
                  {['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SB', 'ND'].map(day => (
                      <div key={day} className="py-2 text-center text-xs font-bold text-slate-500">
                          {day}
                      </div>
                  ))}
              </div>
              <div className="grid grid-cols-7">
                  {gridCells}
              </div>
          </div>
      )
  };

  return (
    <div className="max-w-screen-2xl mx-auto h-full flex flex-col relative">
      <AnimationStyles />
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        
        {/* Left: Nav */}
        <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="flex items-center gap-2 bg-[#111827] border border-slate-800 rounded-lg p-1">
                 <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-700 rounded text-slate-400 transition-colors"><ChevronLeft size={20} /></button>
                 <span className="w-32 text-center font-bold text-white tabular-nums">Styczeń 2026</span>
                 <button onClick={handleNextMonth} className="p-1 hover:bg-slate-700 rounded text-slate-400 transition-colors"><ChevronRight size={20} /></button>
             </div>
             <h2 className="text-2xl font-bold text-white hidden md:block">Kalendarz</h2>
        </div>

        {/* Center: View Switcher */}
        <div className="flex p-1 bg-[#111827] border border-slate-800 rounded-lg">
            <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                <AlignJustify size={16} /> Lista
            </button>
            <button 
                onClick={() => setViewMode('month')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'month' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
                <Grid3X3 size={16} /> Miesiąc
            </button>
        </div>

        {/* Right: Action */}
        <button 
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium text-sm transition-colors shadow-lg shadow-cyan-900/20"
        >
            <Plus size={18} /> <span className="hidden sm:inline">Nowe wydarzenie</span>
        </button>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1">
          {viewMode === 'list' ? <ListView /> : <MonthView />}
      </div>

      {/* SIDE PANEL (OVERLAY) */}
      {selectedEvent && (
          <SidePanel 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)}
            onEdit={handleOpenEdit}
            onDelete={handleOpenDelete}
          />
      )}

      {/* ADD/EDIT EVENT MODAL */}
      {isAddModalOpen && (
        <AddEventModal 
           initialData={editingEvent}
           onClose={() => {
              setIsAddModalOpen(false);
              setEditingEvent(null);
           }} 
           onSave={handleSaveEvent} 
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {isDeleteModalOpen && (
        <DeleteConfirmationModal 
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteEvent}
        />
      )}

      {/* NOTIFICATIONS */}
      {toast && (
        <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
        />
      )}

    </div>
  );
};