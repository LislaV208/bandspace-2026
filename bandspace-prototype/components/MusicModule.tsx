import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, Music, Mic2, Hash, Clock, 
  Search, Filter, MoreHorizontal, ArrowLeft,
  FileAudio, Download, ExternalLink, MessageSquare,
  Clock3, Edit3, Save, Share2, Plus, Volume2,
  FileText, X, ChevronDown, ListMusic, SkipBack, SkipForward,
  Trash2, AlertTriangle, Loader2, Upload, Pencil, Send,
  Disc, Sliders, Piano, File
} from 'lucide-react';
import { Song, SongStatus, AudioVersion, VersionType } from '../types';
import { useData } from '../context/DataContext';

interface PlaybackState {
  songId: string;
  versionId: string;
  isPlaying: boolean;
}

// --- COMPONENTS ---

const StatusBadge: React.FC<{ status: SongStatus }> = ({ status }) => {
  const configs = {
    ready: { label: 'Gotowy', class: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    working: { label: 'W trakcie', class: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
    idea: { label: 'Szkic', class: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
  };
  const config = configs[status];
  
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${config.class}`}>
      {config.label}
    </span>
  );
};

const VersionTypeBadge: React.FC<{ type: VersionType }> = ({ type }) => {
   const config = {
      demo: { label: 'DEMO', icon: <Piano size={10} />, class: 'bg-slate-700 text-slate-300 border-slate-600' },
      mix: { label: 'MIX', icon: <Sliders size={10} />, class: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      master: { label: 'MASTER', icon: <Disc size={10} />, class: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' }
   }[type];

   return (
      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-bold tracking-wider uppercase ${config.class}`}>
         {config.icon} {config.label}
      </span>
   );
};

// --- MODALS ---

interface UploadVersionModalProps {
   onClose: () => void;
   onUpload: (file: File, type: VersionType, description: string) => void;
}

const UploadVersionModal: React.FC<UploadVersionModalProps> = ({ onClose, onUpload }) => {
   const [file, setFile] = useState<File | null>(null);
   const [type, setType] = useState<VersionType>('demo');
   const [description, setDescription] = useState('');
   const fileInputRef = useRef<HTMLInputElement>(null);

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
         setFile(e.target.files[0]);
      }
   };

   const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
         setFile(e.dataTransfer.files[0]);
      }
   };

   const handleSubmit = () => {
      if (!file) return;
      onUpload(file, type, description);
   };

   return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
         <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
         <div className="relative w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[90vh]">
            
            <div className="p-6 border-b border-slate-800 bg-[#0B1120] flex justify-between items-center">
               <h2 className="text-xl font-bold text-white">Dodaj nową wersję</h2>
               <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
               {/* 1. Dropzone */}
               {!file ? (
                  <div 
                     onDragOver={(e) => e.preventDefault()}
                     onDrop={handleDrop}
                     onClick={() => fileInputRef.current?.click()}
                     className="border-2 border-dashed border-slate-700 hover:border-cyan-500 hover:bg-slate-800/50 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all group"
                  >
                     <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="audio/*" />
                     <div className="w-16 h-16 rounded-full bg-slate-800 group-hover:bg-cyan-500/10 flex items-center justify-center mb-4 transition-colors">
                        <Upload size={32} className="text-slate-400 group-hover:text-cyan-400" />
                     </div>
                     <p className="text-white font-medium mb-1">Kliknij lub upuść plik tutaj</p>
                     <p className="text-slate-500 text-sm">MP3, WAV, M4A (max 50MB)</p>
                  </div>
               ) : (
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center justify-between">
                     <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-10 h-10 rounded bg-cyan-500/20 flex items-center justify-center shrink-0">
                           <Music size={20} className="text-cyan-400" />
                        </div>
                        <div className="min-w-0">
                           <div className="text-white font-medium truncate">{file.name}</div>
                           <div className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                        </div>
                     </div>
                     <button onClick={() => setFile(null)} className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-colors">
                        <Trash2 size={18} />
                     </button>
                  </div>
               )}

               {/* 2. Formularz (Pokaż tylko gdy plik wybrany) */}
               {file && (
                  <div className="space-y-6 animate-in slide-in-from-bottom-2 fade-in">
                     
                     {/* Typ Wersji */}
                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-3">Typ wersji</label>
                        <div className="grid grid-cols-3 gap-3">
                           {[
                              { id: 'demo', label: 'Demo', icon: <Piano size={16} /> },
                              { id: 'mix', label: 'Mix', icon: <Sliders size={16} /> },
                              { id: 'master', label: 'Master', icon: <Disc size={16} /> },
                           ].map((t) => (
                              <button
                                 key={t.id}
                                 onClick={() => setType(t.id as VersionType)}
                                 className={`flex flex-col items-center justify-center gap-2 py-3 rounded-xl border transition-all
                                    ${type === t.id 
                                       ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_15px_-3px_rgba(6,182,212,0.2)]' 
                                       : 'bg-slate-800/30 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                    }
                                 `}
                              >
                                 {t.icon}
                                 <span className="text-xs font-bold uppercase tracking-wide">{t.label}</span>
                              </button>
                           ))}
                        </div>
                     </div>

                     {/* Opis Zmian */}
                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Opis zmian (Changelog)</label>
                        <textarea 
                           value={description}
                           onChange={(e) => setDescription(e.target.value)}
                           placeholder="Np. Podgłośniony wokal w refrenie, nowa solówka..."
                           rows={3}
                           className="w-full bg-[#1E293B] border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm resize-none"
                        />
                        <p className="text-xs text-slate-500 mt-2">Krótka informacja dla zespołu, co się zmieniło w tej wersji.</p>
                     </div>
                  </div>
               )}
            </div>

            <div className="p-6 border-t border-slate-800 bg-[#0B1120] flex justify-end gap-3">
               <button onClick={onClose} className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors">
                  Anuluj
               </button>
               <button 
                  onClick={handleSubmit}
                  disabled={!file}
                  className="flex items-center gap-2 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium text-sm transition-all shadow-lg shadow-cyan-900/20"
               >
                  <Send size={16} />
                  Wyślij
               </button>
            </div>
         </div>
      </div>
   );
};

interface DeleteConfirmationModalProps {
  onClose: () => void;
  onConfirm: () => Promise<void>;
  itemName: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ onClose, onConfirm, itemName }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    await onConfirm();
    setIsDeleting(false);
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
             <h3 className="text-lg font-bold text-white">Usunąć utwór?</h3>
             <p className="text-slate-400 text-sm">Czy na pewno chcesz usunąć "{itemName}"? Tej operacji nie można cofnąć.</p>
          </div>
        </div>
        
        <div className="flex gap-3 justify-end mt-6">
          <button 
             onClick={onClose}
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

interface AddSongModalProps {
  initialData?: Song;
  onClose: () => void;
  onSave: (data: { title: string; status: SongStatus; bpm: string; key: string }) => void;
}

const AddSongModal: React.FC<AddSongModalProps> = ({ initialData, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<SongStatus>('idea');
  const [bpm, setBpm] = useState('');
  const [key, setKey] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setStatus(initialData.status);
      setBpm(initialData.bpm ? initialData.bpm.toString() : '');
      setKey(initialData.key);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title, status, bpm, key });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
       <div className="relative w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95">
          <form onSubmit={handleSubmit}>
            <div className="p-6 border-b border-slate-800 bg-[#0B1120] flex justify-between items-center">
               <h2 className="text-xl font-bold text-white">{initialData ? 'Edytuj Utwór' : 'Nowy Utwór'}</h2>
               <button type="button" onClick={onClose} className="text-slate-400 hover:text-white">
                  <X size={24} />
               </button>
            </div>
            
            <div className="p-6 space-y-5">
               {/* Tytuł */}
               <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Tytuł utworu <span className="text-red-400">*</span></label>
                  <input 
                     autoFocus
                     type="text" 
                     value={title}
                     onChange={(e) => setTitle(e.target.value)}
                     placeholder="np. Nowy Kawałek" 
                     className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  />
               </div>

               {/* Status */}
               <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-2">
                     {(['idea', 'working', 'ready'] as const).map((s) => (
                        <button
                           key={s}
                           type="button"
                           onClick={() => setStatus(s)}
                           className={`py-2 rounded-lg border text-xs font-bold uppercase transition-all
                              ${status === s 
                                 ? s === 'ready' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                                 : s === 'working' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                                 : 'bg-slate-500/20 border-slate-500 text-slate-300'
                                 : 'bg-slate-800 border-slate-700 text-slate-500 hover:bg-slate-700'
                              }
                           `}
                        >
                           {s === 'idea' ? 'Szkic' : s === 'working' ? 'W trakcie' : 'Gotowy'}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Metadane */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-slate-400 mb-1.5">BPM</label>
                     <input 
                        type="number" 
                        value={bpm}
                        onChange={(e) => setBpm(e.target.value)}
                        placeholder="np. 120"
                        className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-400 mb-1.5">Tonacja</label>
                     <input 
                        type="text" 
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="np. C-moll"
                        className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                     />
                  </div>
               </div>
            </div>

            {/* Zmodyfikowany Footer: brak tła i ramki, dostosowany padding */}
            <div className="px-6 pb-6 pt-2 flex justify-end gap-3">
               <button 
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors"
               >
                  Anuluj
               </button>
               <button 
                  type="submit"
                  disabled={!title.trim()}
                  className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium text-sm transition-all shadow-lg shadow-cyan-900/20"
               >
                  {initialData ? 'Zapisz zmiany' : 'Utwórz utwór'}
               </button>
            </div>
          </form>
       </div>
    </div>
  );
};

// --- GLOBAL STICKY PLAYER ---

interface StickyPlayerProps {
  playback: PlaybackState | null;
  songs: Song[];
  onTogglePlay: () => void;
}

const StickyPlayer: React.FC<StickyPlayerProps> = ({ playback, songs, onTogglePlay }) => {
  if (!playback) return null;

  const currentSong = songs.find(s => s.id === playback.songId);
  const currentVersion = currentSong?.versions.find(v => v.id === playback.versionId);

  if (!currentSong || !currentVersion) return null;

  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 h-24 bg-[#0B1120] border-t border-slate-800 z-50 flex flex-col shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-500">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-slate-800 cursor-pointer group">
         <div className="h-full bg-cyan-500 w-1/3 relative group-hover:bg-cyan-400 transition-colors">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
         </div>
      </div>

      <div className="flex-1 flex items-center justify-between px-6">
         {/* Left: Track Info */}
         <div className="flex items-center gap-4 w-1/3 min-w-0">
            <div className="w-12 h-12 bg-slate-800 rounded-md flex items-center justify-center shrink-0 border border-slate-700">
               <Music size={20} className="text-slate-500" />
            </div>
            <div className="min-w-0">
               <div className="text-white font-bold truncate text-sm">{currentSong.title}</div>
               <div className="text-slate-400 text-xs truncate">{currentVersion.name}</div>
            </div>
         </div>

         {/* Center: Controls */}
         <div className="flex flex-col items-center justify-center gap-1 w-1/3">
            <div className="flex items-center gap-6">
               <button className="text-slate-400 hover:text-white transition-colors"><SkipBack size={20} /></button>
               <button 
                  onClick={onTogglePlay}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-105 transition-transform"
               >
                  {playback.isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
               </button>
               <button className="text-slate-400 hover:text-white transition-colors"><SkipForward size={20} /></button>
            </div>
         </div>

         {/* Right: Volume & Extras */}
         <div className="flex items-center justify-end gap-4 w-1/3">
             <div className="hidden md:flex items-center gap-2 group">
                <Volume2 size={18} className="text-slate-400 group-hover:text-white" />
                <div className="w-20 h-1 bg-slate-700 rounded-full cursor-pointer overflow-hidden">
                   <div className="w-3/4 h-full bg-slate-500 group-hover:bg-cyan-400 transition-colors" />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
};

// --- LYRICS PANEL (SLIDE OVER) ---

interface LyricsPanelProps {
  song: Song;
  onClose: () => void;
  onSave: (newLyrics: string) => void;
}

const LyricsPanel: React.FC<LyricsPanelProps> = ({ song, onClose, onSave }) => {
   const [isEditing, setIsEditing] = useState(false);
   const [editedLyrics, setEditedLyrics] = useState(song.lyrics);

   // Sync local state when song lyrics change (e.g. after delete or selection change)
   useEffect(() => {
     setEditedLyrics(song.lyrics);
   }, [song.lyrics]);

   // Derived state: Editor is visible if user clicked edit OR if there are no lyrics
   const isContentEmpty = !song.lyrics;
   const showEditor = isEditing || isContentEmpty;

   const handleSave = () => {
      if (!editedLyrics.trim()) return; // Nie pozwalaj zapisać pustego
      onSave(editedLyrics);
      setIsEditing(false);
   };

   const handleDelete = () => {
      if(confirm('Na pewno usunąć tekst?')) {
        onSave('');
        setIsEditing(false); // Will fallback to showEditor=true because lyrics are empty
      }
   };

   const renderLyricsText = () => {
      if (!song.lyrics) return null;
      return song.lyrics.split('\n').map((line, idx) => {
         const trimmed = line.trim();
         if (!trimmed) return <div key={idx} className="h-6" />;
         const isSectionHeader = trimmed.startsWith('[') && trimmed.endsWith(']');
         
         if (isSectionHeader) {
            const content = trimmed.slice(1, -1);
            return (
               <h3 key={idx} className="text-cyan-400 font-bold text-lg mt-8 mb-4 uppercase tracking-wider">
                  {content}
               </h3>
            );
         }
         return (
            <p key={idx} className="text-xl md:text-2xl text-slate-200 leading-relaxed font-medium mb-2">
               {line}
            </p>
         );
      });
   };

   return (
    <div className="fixed inset-0 z-[60] flex justify-end">
       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
       <div className="relative w-full md:w-[600px] bg-[#0F172A] h-full shadow-2xl border-l border-slate-800 flex flex-col animate-slide-in-right">
          <div className="p-6 border-b border-slate-800 bg-[#0B1120] flex justify-between items-center">
             <div>
                <h2 className="text-xl font-bold text-white">{song.title}</h2>
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Tekst utworu</div>
             </div>
             
             <div className="flex items-center gap-2">
                {!showEditor && (
                   <>
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                        title="Edytuj tekst"
                      >
                         <Pencil size={20} />
                      </button>
                      <button 
                        onClick={handleDelete}
                        className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                        title="Usuń tekst"
                      >
                         <Trash2 size={20} />
                      </button>
                   </>
                )}
                <div className="w-px h-6 bg-slate-700 mx-1"></div>
                <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                   <X size={24} />
                </button>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
             {showEditor ? (
                <div className="flex-1 p-6 flex flex-col">
                   <textarea
                      autoFocus 
                      className="flex-1 w-full bg-[#1E293B] border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono text-sm leading-relaxed resize-none"
                      value={editedLyrics}
                      onChange={(e) => setEditedLyrics(e.target.value)}
                      placeholder={isContentEmpty ? "Wpisz tekst utworu..." : "Edytuj tekst..."}
                   />
                   <div className="flex justify-end gap-3 mt-4">
                      <button 
                        onClick={() => {
                           setIsEditing(false);
                           setEditedLyrics(song.lyrics);
                        }}
                        className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors"
                      >
                         Anuluj
                      </button>
                      <button 
                        onClick={handleSave}
                        disabled={!editedLyrics.trim()}
                        className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium text-sm transition-all"
                      >
                         Zapisz tekst
                      </button>
                   </div>
                </div>
             ) : (
               <div className="p-8 md:p-12 pb-24">
                  {renderLyricsText()}
               </div>
             )}
          </div>
       </div>
    </div>
   );
};

// --- VIEWS ---

const SongList: React.FC<{ 
  onSelect: (song: Song) => void;
  songs: Song[];
  playback: PlaybackState | null;
  onPlay: (song: Song) => void;
  onDelete: (song: Song) => void;
  onAddSong: () => void;
}> = ({ onSelect, songs, playback, onPlay, onDelete, onAddSong }) => {
  const [filter, setFilter] = useState<'all' | SongStatus>('all');

  const filteredSongs = filter === 'all' 
    ? songs 
    : songs.filter(s => s.status === filter);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Biblioteka Utworów</h2>
          <p className="text-slate-400 text-sm">Wszystkie kawałki w jednym miejscu.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="flex bg-[#111827] p-1 rounded-lg border border-slate-800">
             {(['all', 'working', 'ready', 'idea'] as const).map((f) => (
               <button
                 key={f}
                 onClick={() => setFilter(f)}
                 className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                   filter === f 
                     ? 'bg-slate-700 text-white shadow-sm' 
                     : 'text-slate-400 hover:text-slate-200'
                 }`}
               >
                 {f === 'all' ? 'Wszystkie' : f === 'working' ? 'W trakcie' : f === 'ready' ? 'Gotowe' : 'Szkice'}
               </button>
             ))}
           </div>
           
           <button 
             onClick={onAddSong}
             className="hidden md:flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium text-sm transition-colors shadow-lg shadow-cyan-900/20"
           >
             <Plus size={18} /> Nowy Utwór
           </button>
           <button 
              onClick={onAddSong}
              className="md:hidden w-10 h-10 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg flex items-center justify-center shadow-lg"
           >
              <Plus size={20} />
           </button>
        </div>
      </div>

      {/* List */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
        {/* Table Header - UPDATE COLS */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-[#0B1120] border-b border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-1 text-center"></div> {/* Empty Play Header */}
          <div className="col-span-4 md:col-span-4">Tytuł</div>
          <div className="col-span-2 hidden md:block">Status</div>
          <div className="hidden md:block col-span-2">Zmiana</div>
          <div className="hidden md:block col-span-2">Info</div>
          <div className="col-span-1 text-right">Usuń</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-800">
          {filteredSongs.map(song => {
             const isPlayingThis = playback?.songId === song.id && playback?.isPlaying;
             return (
              <div 
                key={song.id}
                onClick={() => onSelect(song)}
                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-800/30 transition-colors cursor-pointer group"
              >
                {/* Play Column */}
                <div className="col-span-1 flex justify-center">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onPlay(song); }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:scale-110 ${
                      isPlayingThis
                        ? 'bg-cyan-500 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                        : 'bg-transparent border-slate-700 text-slate-400 group-hover:border-cyan-500/50 group-hover:bg-slate-800 group-hover:text-cyan-400'
                    }`}
                  >
                    {isPlayingThis ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
                  </button>
                </div>

                {/* Title Col */}
                <div className="col-span-4 md:col-span-4">
                    <div className={`font-bold text-base transition-colors ${isPlayingThis ? 'text-cyan-400' : 'text-white group-hover:text-cyan-400'}`}>{song.title}</div>
                </div>

                {/* Status Col - NEW */}
                <div className="col-span-2 hidden md:block">
                     <StatusBadge status={song.status} />
                </div>

                {/* Modified Col */}
                <div className="hidden md:block col-span-2">
                  <div className="text-sm text-slate-300">{song.lastModified}</div>
                  <div className="text-xs text-slate-500">{song.modifiedBy}</div>
                </div>

                {/* Metadata Col - CONDITIONAL */}
                <div className="hidden md:block col-span-2">
                  <div className="flex flex-col gap-1">
                    {song.bpm && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <Clock size={12} className="text-slate-600" /> 
                        <span>{song.bpm} BPM</span>
                      </div>
                    )}
                    {song.key && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <Hash size={12} className="text-slate-600" /> 
                        <span>{song.key}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Col (DELETE) */}
                <div className="col-span-1 flex justify-end">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(song); }}
                    className="p-2 text-slate-600 hover:text-red-400 transition-colors"
                  >
                      <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const SongWorkspace: React.FC<{
  song: Song;
  onBack: () => void;
  playback: PlaybackState | null;
  onPlayVersion: (versionId: string) => void;
  onToggleLyrics: () => void;
  onEditSong: () => void;
  onDeleteSong: () => void;
  onAddComment: (text: string) => void;
  onAddVersion: () => void;
}> = ({ song, onBack, playback, onPlayVersion, onToggleLyrics, onEditSong, onDeleteSong, onAddComment, onAddVersion }) => {

  const [activeVersionId, setActiveVersionId] = useState<string>('');
  const [commentText, setCommentText] = useState('');

  // Initialize active version:
  useEffect(() => {
    if (playback && playback.songId === song.id) {
        setActiveVersionId(playback.versionId);
    } else {
        const main = song.versions.find(v => v.isMain);
        setActiveVersionId(main ? main.id : song.versions[0]?.id || '');
    }
  }, [song, playback]);

  const handleSendComment = () => {
    if(!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText('');
  };

  return (
    <div className="h-full flex flex-col animate-in slide-in-from-right-8 fade-in duration-500 pb-24">
      
      {/* Top Bar / Header - SINGLE LINE ALIGNMENT */}
      <div className="flex items-center gap-4 mb-6 shrink-0 h-14 border-b border-slate-800/50 pb-2">
           <button 
             onClick={onBack}
             className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
           >
             <ArrowLeft size={20} />
           </button>
           
           <h1 className="text-2xl font-bold text-white tracking-tight shrink-0">{song.title}</h1>
           
           {/* Edit / Delete Actions */}
           <div className="flex items-center gap-1 shrink-0 ml-1">
             <button 
               onClick={onEditSong}
               className="p-1.5 rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition-colors"
               title="Edytuj utwór"
             >
                <Pencil size={16} />
             </button>
             <button 
               onClick={onDeleteSong}
               className="p-1.5 rounded-md text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
               title="Usuń utwór"
             >
                <Trash2 size={16} />
             </button>
           </div>
           
           <div className="shrink-0 scale-90 ml-2">
               <StatusBadge status={song.status} />
           </div>

           {/* Vertical Separator */}
           <div className="h-6 w-px bg-slate-700 mx-2 shrink-0"></div>
           
           <div className="flex items-center gap-4 text-sm font-medium text-slate-400 shrink-0">
               {song.bpm && (
                  <div className="flex items-center gap-1.5">
                     <Clock size={14} className="text-slate-500" /> {song.bpm} BPM
                  </div>
               )}
               {song.key && (
                  <div className="flex items-center gap-1.5">
                     <Hash size={14} className="text-slate-500" /> {song.key}
                  </div>
               )}
           </div>

           {/* Spacer */}
           <div className="flex-1" />

           <button 
              onClick={onToggleLyrics}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium transition-colors group shrink-0"
           >
              <FileText size={16} className="text-cyan-400 group-hover:scale-110 transition-transform" />
              Tekst utworu
           </button>
      </div>

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        
        {/* CENTER: Versions History (8 cols) */}
        <div className="lg:col-span-8 flex flex-col bg-[#111827] border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-[#0B1120]">
              <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                 <ListMusic size={16} className="text-cyan-400" /> Historia Wersji
              </h3>
              <button 
                  onClick={onAddVersion}
                  className="text-xs flex items-center gap-1 px-3 py-1.5 rounded-md bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 font-medium transition-colors"
               >
                  <Plus size={14} /> Dodaj nową
               </button>
           </div>
           
           <div className="flex-1 overflow-y-auto">
              {song.versions.length === 0 ? (
                /* EMPTY STATE / CTA */
                <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900/50">
                    <div 
                        onClick={onAddVersion}
                        className="w-20 h-20 rounded-full bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center mb-6 group cursor-pointer hover:border-cyan-500 hover:bg-slate-800/80 transition-all"
                    >
                       <Upload size={32} className="text-slate-400 group-hover:text-cyan-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Wrzuć pierwszy plik audio</h4>
                    <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">
                       Ten utwór jest jeszcze pusty. Dodaj plik <strong>MP3</strong> lub <strong>WAV</strong>, aby rozpocząć pracę.
                    </p>
                    <button 
                        onClick={onAddVersion}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium shadow-lg shadow-cyan-900/20 transition-all flex items-center gap-2"
                     >
                       <Upload size={18} />
                       Wybierz plik
                    </button>
                </div>
              ) : (
                /* VERSION TABLE */
                <table className="w-full text-left border-collapse">
                   <thead className="text-xs text-slate-500 uppercase bg-[#0f1623] sticky top-0">
                      <tr>
                         <th className="px-6 py-3 font-semibold w-16 text-center"></th> {/* Empty Header # */}
                         <th className="px-6 py-3 font-semibold w-24">Typ</th>
                         <th className="px-6 py-3 font-semibold">Plik / Opis</th>
                         <th className="px-6 py-3 font-semibold w-32">Dodał</th>
                         <th className="px-6 py-3 font-semibold text-right w-20"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-800/50 text-sm">
                      {song.versions.map((version) => {
                         // Highlight if it's the playback song OR if it's the selected active version in view
                         const isPlayingThis = playback?.songId === song.id && playback?.versionId === version.id && playback.isPlaying;
                         const isSelected = activeVersionId === version.id;
                         
                         return (
                            <tr 
                               key={version.id} 
                               className={`group transition-colors ${isSelected || isPlayingThis ? 'bg-cyan-500/5' : 'hover:bg-slate-800/30'}`}
                            >
                               <td className="px-6 py-4 text-center">
                                  <button 
                                     onClick={() => onPlayVersion(version.id)}
                                     className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                        isPlayingThis 
                                           ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 scale-110' 
                                           : 'bg-slate-800 text-slate-400 group-hover:text-cyan-400 group-hover:bg-slate-700'
                                     }`}
                                  >
                                     {isPlayingThis ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
                                  </button>
                               </td>
                               <td className="px-6 py-4">
                                  <VersionTypeBadge type={version.type} />
                               </td>
                               <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                     <span className={`font-medium mb-1 ${isSelected ? 'text-cyan-400' : 'text-slate-200'}`}>
                                        {version.name}
                                     </span>
                                     {version.description && (
                                        <span className="text-xs text-slate-500">{version.description}</span>
                                     )}
                                  </div>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                     <span className="text-slate-300 font-medium">{version.addedBy}</span>
                                     <span className="text-xs text-slate-500">{version.date}</span>
                                  </div>
                               </td>
                               <td className="px-6 py-4 text-right">
                                  <button className="p-2 text-slate-500 hover:text-white transition-colors">
                                     <Download size={18} />
                                  </button>
                               </td>
                            </tr>
                         );
                      })}
                   </tbody>
                </table>
              )}
           </div>
        </div>

        {/* RIGHT: Chat / Notes (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden">
           
           <div className="bg-[#111827] border border-slate-800 rounded-xl flex-1 flex flex-col min-h-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-[#0B1120]">
                 <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                    <MessageSquare size={16} className="text-emerald-400" /> Notatki zespołu
                 </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                 {song.comments.length > 0 ? song.comments.map((comment, i) => (
                    <div key={i} className="flex gap-3">
                       <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white shrink-0 border border-slate-600">
                          {comment.user.charAt(0)}
                       </div>
                       <div>
                          <div className="flex items-baseline gap-2">
                             <span className="text-sm font-bold text-slate-200">{comment.user}</span>
                             <span className="text-[10px] text-slate-500">{comment.time}</span>
                          </div>
                          <div className="mt-1 p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm leading-relaxed">
                             {comment.text}
                          </div>
                       </div>
                    </div>
                 )) : (
                    <div className="text-center text-slate-600 text-sm py-8 italic">Brak komentarzy. Napisz coś!</div>
                 )}
              </div>
              <div className="p-3 border-t border-slate-800 bg-[#0B1120] flex gap-2">
                 <input 
                    type="text" 
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                    placeholder="Napisz komentarz..." 
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder-slate-500"
                 />
                 <button 
                    onClick={handleSendComment}
                    disabled={!commentText.trim()}
                    className="p-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition-colors"
                 >
                    <Send size={18} />
                 </button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

// --- MAIN CONTAINER ---

export const MusicModule: React.FC = () => {
  const { songs, addSong, updateSong, deleteSong } = useData();

  // Start in List View
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  
  // Data State for Delete / Create
  const [songToDelete, setSongToDelete] = useState<Song | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [songToEdit, setSongToEdit] = useState<Song | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  // UI State
  const [showLyrics, setShowLyrics] = useState(false);

  // Master Playback State (Global) - Initialize with first song from list (paused)
  const [playbackState, setPlaybackState] = useState<PlaybackState | null>(() => {
    if (songs.length > 0) {
      const firstSong = songs[0];
      // Try to find main version, otherwise take first available version
      const firstVersion = firstSong.versions.find(v => v.isMain) || firstSong.versions[0];
      
      if (firstVersion) {
        return {
          songId: firstSong.id,
          versionId: firstVersion.id,
          isPlaying: false // Paused by default
        };
      }
    }
    return null;
  });

  // Keep selectedSong in sync with global state if it changes
  useEffect(() => {
     if (selectedSong) {
        const fresh = songs.find(s => s.id === selectedSong.id);
        if (fresh) setSelectedSong(fresh);
     }
  }, [songs]);

  // Handlers
  const handleSelectSong = (song: Song) => {
    setSelectedSong(song);
    setView('detail');

    if (!playbackState?.isPlaying) {
       const versionToLoad = song.versions.find(v => v.isMain) || song.versions[0];
       if (versionToLoad) {
          setPlaybackState({
             songId: song.id,
             versionId: versionToLoad.id,
             isPlaying: false
          });
       }
    }
  };

  const handleBack = () => {
    setSelectedSong(null);
    setView('list');
    setShowLyrics(false);
  };

  const handlePlayFromList = (song: Song) => {
     const versionToPlay = song.versions.find(v => v.isMain) || song.versions[0];
     if (!versionToPlay) return;

     if (playbackState?.songId === song.id && playbackState?.isPlaying) {
        setPlaybackState({ ...playbackState, isPlaying: false });
     } else {
        setPlaybackState({ songId: song.id, versionId: versionToPlay.id, isPlaying: true });
     }
  };

  const handlePlayVersion = (songId: string, versionId: string) => {
      if (playbackState?.songId === songId && playbackState?.versionId === versionId) {
          // Toggle
          setPlaybackState({ ...playbackState, isPlaying: !playbackState.isPlaying });
      } else {
          // New
          setPlaybackState({ songId, versionId, isPlaying: true });
      }
  };

  const handleGlobalTogglePlay = () => {
      if (playbackState) {
          setPlaybackState({ ...playbackState, isPlaying: !playbackState.isPlaying });
      }
  };

  const handleDeleteConfirm = async () => {
     if (!songToDelete) return;
     await new Promise(r => setTimeout(r, 600));
     
     deleteSong(songToDelete.id);
     
     if (selectedSong?.id === songToDelete.id) {
        setSelectedSong(null);
        setView('list');
     }
     setSongToDelete(null);
  };

  const handleSaveSong = (data: { title: string; status: SongStatus; bpm: string; key: string }) => {
      if (songToEdit) {
         // EDIT EXISTING
         const updated = { ...songToEdit, ...data };
         updateSong(updated);
      } else {
         // CREATE NEW
         const newSong: Song = {
            id: Date.now().toString(),
            title: data.title,
            status: data.status,
            lastModified: 'Przed chwilą',
            modifiedBy: 'Ja', 
            bpm: data.bpm,
            key: data.key,
            duration: '-',
            lyrics: '',
            versions: [], 
            links: [],
            comments: []
         };
         addSong(newSong);
         setSelectedSong(newSong);
         setView('detail');
      }
      setIsAddModalOpen(false);
      setSongToEdit(null);
  };

  const handleUpdateLyrics = (newLyrics: string) => {
      if (!selectedSong) return;
      const updatedSong = { ...selectedSong, lyrics: newLyrics };
      updateSong(updatedSong);
  };

  const handleAddComment = (text: string) => {
    if (!selectedSong) return;
    const newComment = {
       user: 'Ja',
       text: text,
       time: 'Teraz'
    };
    const updatedSong = { ...selectedSong, comments: [...selectedSong.comments, newComment] };
    updateSong(updatedSong);
  };

  const handleUploadVersion = (file: File, type: VersionType, description: string) => {
     if (!selectedSong) return;

     const newVersion: AudioVersion = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        addedBy: 'Ja',
        date: 'Przed chwilą',
        isMain: false,
        type: type,
        description: description,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
     };

     const updatedSong = { ...selectedSong, versions: [newVersion, ...selectedSong.versions] };
     updateSong(updatedSong);
     setIsUploadModalOpen(false);
  };

  return (
    <div className="relative h-full flex flex-col">
      <div className="flex-1 overflow-hidden">
         {view === 'list' ? (
            <div className="h-full overflow-y-auto custom-scrollbar">
               <SongList 
                  onSelect={handleSelectSong} 
                  songs={songs} 
                  playback={playbackState}
                  onPlay={handlePlayFromList}
                  onDelete={(s) => setSongToDelete(s)}
                  onAddSong={() => {
                     setSongToEdit(null);
                     setIsAddModalOpen(true);
                  }}
               />
            </div>
         ) : (
            selectedSong && (
               <div className="h-full overflow-y-auto custom-scrollbar">
                  <SongWorkspace 
                     song={selectedSong} 
                     onBack={handleBack} 
                     playback={playbackState}
                     onPlayVersion={(vId) => handlePlayVersion(selectedSong.id, vId)}
                     onToggleLyrics={() => setShowLyrics(true)}
                     onEditSong={() => {
                        setSongToEdit(selectedSong);
                        setIsAddModalOpen(true);
                     }}
                     onDeleteSong={() => setSongToDelete(selectedSong)}
                     onAddComment={handleAddComment}
                     onAddVersion={() => setIsUploadModalOpen(true)}
                  />
               </div>
            )
         )}
      </div>

      {/* Global Elements */}
      <StickyPlayer 
         playback={playbackState} 
         songs={songs}
         onTogglePlay={handleGlobalTogglePlay}
      />

      {showLyrics && selectedSong && (
         <LyricsPanel 
            song={selectedSong} 
            onClose={() => setShowLyrics(false)} 
            onSave={handleUpdateLyrics}
         />
      )}

      {songToDelete && (
         <DeleteConfirmationModal 
            itemName={songToDelete.title}
            onClose={() => setSongToDelete(null)}
            onConfirm={handleDeleteConfirm}
         />
      )}

      {isAddModalOpen && (
         <AddSongModal 
            initialData={songToEdit || undefined}
            onClose={() => {
               setIsAddModalOpen(false);
               setSongToEdit(null);
            }}
            onSave={handleSaveSong}
         />
      )}

      {isUploadModalOpen && (
         <UploadVersionModal 
            onClose={() => setIsUploadModalOpen(false)}
            onUpload={handleUploadVersion}
         />
      )}
    </div>
  );
};