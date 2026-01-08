
export type NavItem = 'pulpit' | 'kalendarz' | 'muzyka' | 'zespol' | 'pliki' | 'finanse';

export interface BandMember {
  id: string;
  name: string;
  role?: string;
  status: 'available' | 'unavailable' | 'missing';
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  time: string;
  type?: 'music' | 'general';
}

export interface EventDetails {
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  schedule: Array<{ time: string; activity: string }>;
  status: 'confirmed' | 'pending' | 'cancelled';
  imageUrl: string;
}

export interface UpcomingEvent {
  id: string;
  date: string;
  day: string;
  title: string;
  location: string;
}

export type EventCategory = 'Koncert' | 'Próba' | 'Transport' | 'Studio' | 'Teledysk / Foto' | 'Inne';

export interface CalendarEvent {
  id: string;
  date: Date;
  title?: string; // Nazwa (niewymagane)
  venue: string; // Miejsce (wymagane)
  city?: string; // Opcjonalnie wyciągane z miejsca lub osobne pole, w prototypie uprościmy
  type: EventCategory;
  status: 'confirmed' | 'unconfirmed';
  timeStart?: string; // Godzina (niewymagane)
  notes?: string;
}

// --- Music Module Types ---

export type SongStatus = 'ready' | 'working' | 'idea';
export type VersionType = 'demo' | 'mix' | 'master';

export interface AudioVersion {
  id: string;
  name: string;
  addedBy: string;
  date: string;
  isMain: boolean;
  type: VersionType;
  description?: string;
  size?: string;
}

export interface SongComment {
  user: string;
  text: string;
  time: string;
}

export interface Song {
  id: string;
  title: string;
  status: SongStatus;
  lastModified?: string;
  modifiedBy?: string;
  bpm?: number | string;
  key?: string;
  duration?: string;
  lyrics: string;
  versions: AudioVersion[];
  links: string[];
  comments: SongComment[];
}

// --- Team Module Types ---

export type TeamMemberGroup = 'musician' | 'crew' | 'sub';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone?: string;
  email?: string;
  group: TeamMemberGroup;
  avatarUrl?: string;
}
