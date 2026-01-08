import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CalendarEvent, Song, TeamMember, BandMember } from '../types';

// --- MOCK DATA ---

const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: '1',
    date: new Date(2026, 0, 4),
    title: 'Trasa Zimowa - Start',
    venue: 'Klub Stary Klasztor, Wrocław',
    type: 'Koncert',
    status: 'confirmed',
    timeStart: '20:30',
    notes: 'Pamiętać o wysłaniu ridera tydzień wcześniej. Hotel blisko rynku.',
  },
  {
    id: '2',
    date: new Date(2026, 0, 10),
    venue: 'Salka 44, Warszawa',
    type: 'Próba',
    status: 'confirmed',
    timeStart: '18:00',
  },
  {
    id: '3',
    date: new Date(2026, 0, 16),
    title: 'Dni Miasta',
    venue: 'Rynek Główny, Poznań',
    type: 'Koncert',
    status: 'unconfirmed',
    timeStart: '19:00',
    notes: 'Czekamy na potwierdzenie budżetu od organizatora.',
  },
  {
    id: '4',
    date: new Date(2026, 0, 24),
    title: 'Sesja zdjęciowa',
    venue: 'Studio A, Kraków',
    type: 'Teledysk / Foto',
    status: 'confirmed',
    timeStart: '10:00',
  },
  {
    id: '5',
    date: new Date(2026, 0, 30),
    title: 'Trasa Zimowa',
    venue: 'Klub Studio, Kraków',
    type: 'Koncert',
    status: 'confirmed',
    timeStart: '21:00'
  }
];

const MOCK_SONGS: Song[] = [
  {
    id: '1',
    title: 'Kobra',
    status: 'working',
    lastModified: 'Wczoraj',
    modifiedBy: 'Zenek Paliwoda',
    bpm: 128,
    key: 'E-moll',
    duration: '3:45',
    lyrics: `[Zwrotka 1]\nCiemna ulica...`,
    versions: [
      { id: 'v3', name: 'Kobra_master_v3.mp3', addedBy: 'Zenek Paliwoda', date: 'Wczoraj', isMain: true, type: 'master', description: 'Finalny master.', size: '8.4 MB' },
    ],
    links: [],
    comments: []
  },
  {
    id: '2',
    title: 'Nocny Lot',
    status: 'ready',
    lastModified: '3 dni temu',
    modifiedBy: 'Zenek Paliwoda',
    bpm: 95,
    key: 'A-dur',
    duration: '4:12',
    lyrics: `[Intro]\n...`,
    versions: [
      { id: 'v1', name: 'Nocny_Lot_FINAL.wav', addedBy: 'Zenek Paliwoda', date: '3 dni temu', isMain: true, type: 'master', description: 'Gotowe.', size: '45 MB' }
    ],
    links: [],
    comments: []
  },
  {
    id: '3',
    title: 'Riff nr 4 (Szkic)',
    status: 'idea',
    lastModified: 'Tydzień temu',
    modifiedBy: 'Andrzej Mucha',
    bpm: 140,
    key: '', 
    duration: '1:30',
    lyrics: '',
    versions: [],
    links: [],
    comments: []
  }
];

const MOCK_TEAM: TeamMember[] = [
  { id: '1', name: 'Zenek Paliwoda', role: 'Wokalista', phone: '+48 600 100 200', email: 'stachu@band.com', group: 'musician' },
  { id: '2', name: 'Józek Burak', role: 'Gitarzysta', phone: '+48 600 300 400', email: 'burak@band.com', group: 'musician' },
  { id: '3', name: 'Andrzej Mucha', role: 'Gitarzysta', phone: '+48 500 600 700', email: 'endrju@band.pl', group: 'musician' },
  { id: '4', name: 'Stefan Balon', role: 'Basista', phone: '+48 700 800 900', email: 'balon@band.pl', group: 'musician' },
  { id: '5', name: 'Wacław Koza', role: 'Perkusista', phone: '+48 666 111 222', email: 'beeee@band.pl', group: 'musician' },
  { id: '6', name: 'Zbyszek Baleron', role: 'Kierowca', phone: '+48 666 111 223', email: 'baleron@crew.pl', group: 'crew' },
  { id: '7', name: 'Leon Główka', role: 'Akustyk', phone: '+48 666 111 212', email: 'leo@sound.pl', group: 'crew' },
  { id: '7', name: 'Waldemar Kaszanka', role: 'Perkusista', phone: '+48 566 111 212', email: 'kakaszanka@drum.pl', group: 'sub' },

];

// --- CONTEXT DEFINITION ---

interface DataContextType {
  events: CalendarEvent[];
  songs: Song[];
  team: TeamMember[];
  
  // Actions
  addEvent: (event: CalendarEvent) => void;
  updateEvent: (event: CalendarEvent) => void;
  deleteEvent: (id: string) => void;

  addSong: (song: Song) => void;
  updateSong: (song: Song) => void;
  deleteSong: (id: string) => void;

  addTeamMember: (member: TeamMember) => void;
  updateTeamMember: (member: TeamMember) => void;
  deleteTeamMember: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [songs, setSongs] = useState<Song[]>(MOCK_SONGS);
  const [team, setTeam] = useState<TeamMember[]>(MOCK_TEAM);

  // Events Logic
  const addEvent = (event: CalendarEvent) => setEvents(prev => [...prev, event]);
  const updateEvent = (event: CalendarEvent) => setEvents(prev => prev.map(e => e.id === event.id ? event : e));
  const deleteEvent = (id: string) => setEvents(prev => prev.filter(e => e.id !== id));

  // Songs Logic
  const addSong = (song: Song) => setSongs(prev => [song, ...prev]);
  const updateSong = (song: Song) => setSongs(prev => prev.map(s => s.id === song.id ? song : s));
  const deleteSong = (id: string) => setSongs(prev => prev.filter(s => s.id !== id));

  // Team Logic
  const addTeamMember = (member: TeamMember) => setTeam(prev => [...prev, member]);
  const updateTeamMember = (member: TeamMember) => setTeam(prev => prev.map(m => m.id === member.id ? member : m));
  const deleteTeamMember = (id: string) => setTeam(prev => prev.filter(m => m.id !== id));

  return (
    <DataContext.Provider value={{
      events, songs, team,
      addEvent, updateEvent, deleteEvent,
      addSong, updateSong, deleteSong,
      addTeamMember, updateTeamMember, deleteTeamMember
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};