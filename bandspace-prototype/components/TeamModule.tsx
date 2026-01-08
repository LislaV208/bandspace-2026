import React, { useState, useEffect } from 'react';
import { 
  Users, Phone, Mail, MoreHorizontal, Plus, 
  Edit3, Trash2, X, CheckCircle2, User, 
  Briefcase, Truck, Mic2, AlertTriangle, Loader2, Copy 
} from 'lucide-react';
import { TeamMember } from '../types';
import { useData } from '../context/DataContext';

// --- TYPES ---
type MemberGroup = 'musician' | 'crew' | 'sub';

// --- HELPER COMPONENTS ---

const Toast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl border bg-emerald-950/90 border-emerald-500/50 text-emerald-200 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <CheckCircle2 size={20} />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

const ConfirmationModal: React.FC<{ 
  isOpen: boolean; 
  title: string; 
  message: string; 
  onClose: () => void; 
  onConfirm: () => Promise<void>; 
}> = ({ isOpen, title, message, onClose, onConfirm }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsProcessing(true);
    await onConfirm();
    setIsProcessing(false);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl p-6 animate-in zoom-in-95">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
             <AlertTriangle size={24} className="text-red-500" />
          </div>
          <div>
             <h3 className="text-lg font-bold text-white">{title}</h3>
             <p className="text-slate-400 text-sm">{message}</p>
          </div>
        </div>
        
        <div className="flex gap-3 justify-end mt-6">
          <button 
             onClick={onClose}
             disabled={isProcessing}
             className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors"
          >
             Anuluj
          </button>
          <button 
             onClick={handleConfirm}
             disabled={isProcessing}
             className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
          >
             {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
             {isProcessing ? 'Usuwanie...' : 'Usuń'}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- ADD / EDIT MODAL ---

interface MemberModalProps {
  initialData?: TeamMember | null;
  onClose: () => void;
  onSave: (data: Omit<TeamMember, 'id'>) => void;
}

const MemberModal: React.FC<MemberModalProps> = ({ initialData, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    phone: '',
    email: '',
    group: 'musician' as MemberGroup
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        role: initialData.role,
        phone: initialData.phone,
        email: initialData.email,
        group: initialData.group
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
       <div className="relative w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[90vh]">
          
          <div className="p-6 border-b border-slate-800 bg-[#0B1120] flex justify-between items-center">
             <h2 className="text-xl font-bold text-white">
                {initialData ? 'Edytuj Członka' : 'Dodaj Osobę'}
             </h2>
             <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
             
             {/* Sekcja 1: Dane */}
             <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <User size={14} /> Dane Podstawowe
                </h3>
                <div className="space-y-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Imię i Nazwisko <span className="text-red-400">*</span></label>
                      <input 
                         required
                         type="text" 
                         value={formData.name}
                         onChange={e => setFormData({...formData, name: e.target.value})}
                         placeholder="np. Jan Kowalski"
                         className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Rola w zespole <span className="text-red-400">*</span></label>
                      <input 
                         required
                         type="text" 
                         value={formData.role}
                         onChange={e => setFormData({...formData, role: e.target.value})}
                         placeholder="np. Perkusista"
                         className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                      />
                   </div>
                </div>
             </div>

             {/* Sekcja 2: Kontakt */}
             <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <Phone size={14} /> Kontakt
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Telefon</label>
                      <input 
                         type="tel" 
                         value={formData.phone}
                         onChange={e => setFormData({...formData, phone: e.target.value})}
                         placeholder="+48..."
                         className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                      <input 
                         type="email" 
                         value={formData.email}
                         onChange={e => setFormData({...formData, email: e.target.value})}
                         placeholder="jan@band.com"
                         className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                      />
                   </div>
                </div>
             </div>

             {/* Sekcja 3: Grupa */}
             <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <Briefcase size={14} /> Grupa
                </h3>
                <div className="grid grid-cols-3 gap-2">
                   {[
                      { id: 'musician', label: 'Muzyk', icon: <Mic2 size={16} /> },
                      { id: 'crew', label: 'Ekipa', icon: <Truck size={16} /> },
                      { id: 'sub', label: 'Zastępstwo', icon: <Users size={16} /> }
                   ].map((g) => (
                      <button
                         key={g.id}
                         type="button"
                         onClick={() => setFormData({...formData, group: g.id as MemberGroup})}
                         className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all
                            ${formData.group === g.id 
                               ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                               : 'bg-[#1E293B] border-slate-700 text-slate-400 hover:bg-slate-800'
                            }
                         `}
                      >
                         {g.icon}
                         <span className="text-xs font-bold uppercase">{g.label}</span>
                      </button>
                   ))}
                </div>
             </div>

          </form>

          <div className="p-6 border-t border-slate-800 bg-[#0B1120] flex justify-end gap-3">
             <button onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors">
                Anuluj
             </button>
             <button 
                onClick={handleSubmit}
                className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium text-sm transition-all shadow-lg shadow-cyan-900/20"
             >
                {initialData ? 'Zapisz zmiany' : 'Dodaj osobę'}
             </button>
          </div>
       </div>
    </div>
  );
};

// --- TEAM MEMBER CARD ---

interface MemberCardProps {
  member: TeamMember;
  onEdit: (member: TeamMember) => void;
  onDelete: (member: TeamMember) => void;
  onCopyPhone: (phone: string) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onEdit, onDelete, onCopyPhone }) => {
  const [showMenu, setShowMenu] = useState(false);

  // Generowanie inicjałów
  const initials = member.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  
  // Kolory avatara zależnie od grupy
  const avatarColors = {
    musician: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
    crew: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    sub: 'bg-slate-700 text-slate-300 border-slate-600',
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 relative group hover:border-slate-700 transition-all shadow-sm hover:shadow-md">
      
      {/* Menu Akcji */}
      <div className="absolute top-4 right-4 z-10">
        <button 
          onClick={() => setShowMenu(!showMenu)} 
          className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <MoreHorizontal size={20} />
        </button>
        
        {showMenu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
            <div className="absolute right-0 top-full mt-1 w-32 bg-[#0F172A] border border-slate-800 rounded-lg shadow-xl overflow-hidden z-20 flex flex-col animate-in fade-in zoom-in-95 duration-150">
              <button 
                onClick={() => { onEdit(member); setShowMenu(false); }}
                className="flex items-center gap-2 px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white text-left transition-colors"
              >
                <Edit3 size={14} /> Edytuj
              </button>
              <button 
                onClick={() => { onDelete(member); setShowMenu(false); }}
                className="flex items-center gap-2 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 text-left transition-colors"
              >
                <Trash2 size={14} /> Usuń
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold border shrink-0 ${avatarColors[member.group]}`}>
          {member.avatarUrl ? (
            <img src={member.avatarUrl} alt={member.name} className="w-full h-full object-cover rounded-2xl" />
          ) : (
            initials
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 pt-0.5">
          <h3 className="text-lg font-bold text-white truncate pr-6">{member.name}</h3>
          <p className="text-sm font-medium text-slate-400 mb-3">{member.role}</p>
          
          <div className="space-y-1.5">
             {member.phone && (
               <button 
                  onClick={() => onCopyPhone(member.phone)}
                  className="group/phone flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors text-left"
                  title="Kliknij, aby skopiować"
               >
                  <Phone size={14} className="text-slate-500 group-hover/phone:text-cyan-400" />
                  <span className="group-hover/phone:underline decoration-slate-600 decoration-dotted underline-offset-4">{member.phone}</span>
                  <Copy size={10} className="opacity-0 group-hover/phone:opacity-100 text-slate-500" />
               </button>
             )}
             {member.email && (
               <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Mail size={14} className="text-slate-500" />
                  <a href={`mailto:${member.email}`} className="hover:text-cyan-400 transition-colors truncate">{member.email}</a>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SECTION ---

const TeamSection: React.FC<{ 
  title: string; 
  members: TeamMember[]; 
  onEdit: (m: TeamMember) => void; 
  onDelete: (m: TeamMember) => void;
  onCopy: (ph: string) => void;
}> = ({ title, members, onEdit, onDelete, onCopy }) => {
  return (
    <div className="mb-16 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">{title}</h2>
        <div className="px-2.5 py-1 bg-slate-800 rounded-md text-xs font-bold text-slate-400 border border-slate-700">
          {members.length}
        </div>
      </div>

      {members.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {members.map(member => (
            <MemberCard 
              key={member.id} 
              member={member} 
              onEdit={onEdit} 
              onDelete={onDelete} 
              onCopyPhone={onCopy}
            />
          ))}
        </div>
      ) : (
        <div className="py-8 text-center border border-dashed border-slate-800 rounded-xl text-slate-500 text-sm">
           Brak osób w tej sekcji.
        </div>
      )}
    </div>
  );
};

// --- MAIN MODULE ---

export const TeamModule: React.FC = () => {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useData();
  
  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [memberToDelete, setMemberToDelete] = useState<TeamMember | null>(null);
  
  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- Handlers ---

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setToastMessage('Skopiowano numer');
  };

  const handleSaveMember = (data: Omit<TeamMember, 'id'>) => {
    if (editingMember) {
      // Edit
      updateTeamMember({ ...editingMember, ...data });
      setToastMessage('Zaktualizowano dane członka zespołu');
    } else {
      // Create
      const newMember: TeamMember = {
        id: Math.random().toString(36).substr(2, 9),
        ...data
      };
      addTeamMember(newMember);
      setToastMessage('Dodano nową osobę do zespołu');
    }
    setIsModalOpen(false);
    setEditingMember(null);
  };

  const handleDeleteConfirm = async () => {
    if (!memberToDelete) return;
    await new Promise(r => setTimeout(r, 600)); // Fake API
    
    deleteTeamMember(memberToDelete.id);
    setToastMessage(`Usunięto: ${memberToDelete.name}`);
    setMemberToDelete(null);
  };

  // --- Filtering ---
  const musicians = team.filter(m => m.group === 'musician');
  const crew = team.filter(m => m.group === 'crew');
  const subs = team.filter(m => m.group === 'sub');

  return (
    <div className="max-w-screen-2xl mx-auto pb-24 relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Zespół</h2>
          <p className="text-slate-400 text-sm">Zarządzaj składem, ekipą i kontaktami.</p>
        </div>
        
        <button 
          onClick={() => { setEditingMember(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium text-sm transition-colors shadow-lg shadow-cyan-900/20"
        >
          <Plus size={18} /> Dodaj Osobę
        </button>
      </div>

      {/* Sections */}
      <div className="mt-8">
         <TeamSection 
            title="Muzycy" 
            members={musicians} 
            onEdit={(m) => { setEditingMember(m); setIsModalOpen(true); }} 
            onDelete={setMemberToDelete}
            onCopy={handleCopyPhone}
         />
         
         <TeamSection 
            title="Ekipa Techniczna" 
            members={crew} 
            onEdit={(m) => { setEditingMember(m); setIsModalOpen(true); }} 
            onDelete={setMemberToDelete}
            onCopy={handleCopyPhone}
         />
         
         <TeamSection 
            title="Współpracownicy / Zastępstwa" 
            members={subs} 
            onEdit={(m) => { setEditingMember(m); setIsModalOpen(true); }} 
            onDelete={setMemberToDelete}
            onCopy={handleCopyPhone}
         />
      </div>

      {/* Modals & Notifications */}
      {isModalOpen && (
        <MemberModal 
           initialData={editingMember}
           onClose={() => { setIsModalOpen(false); setEditingMember(null); }}
           onSave={handleSaveMember}
        />
      )}

      {memberToDelete && (
        <ConfirmationModal 
           isOpen={true}
           title="Usunąć osobę?"
           message={`Czy na pewno chcesz usunąć "${memberToDelete.name}" z listy zespołu?`}
           onClose={() => setMemberToDelete(null)}
           onConfirm={handleDeleteConfirm}
        />
      )}

      {toastMessage && (
        <Toast 
           message={toastMessage} 
           onClose={() => setToastMessage(null)} 
        />
      )}

    </div>
  );
};