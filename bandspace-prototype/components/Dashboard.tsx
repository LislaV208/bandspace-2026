import React from 'react';
import { EventCard } from './EventCard';
import { UpcomingEvents } from './UpcomingEvents';
import { RecentMusicWidget } from './RecentMusicWidget';
import { QuickActions } from './QuickActions';
import { NoticeBoard } from './NoticeBoard';
import { EventDetails, UpcomingEvent, NavItem } from '../types';
import { useData } from '../context/DataContext';

interface DashboardProps {
  onNavigate: (item: NavItem) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { events, songs } = useData();

  // --- Logic for Events ---
  const today = new Date();
  // Filter only future events and sort by date
  const futureEvents = events
    .filter(e => e.date >= new Date(today.setHours(0,0,0,0)))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // 1. Hero Event (First future confirmed concert or just first event)
  const nextEventRaw = futureEvents[0];
  
  let heroEvent: EventDetails;
  
  if (nextEventRaw) {
      heroEvent = {
        title: nextEventRaw.title || nextEventRaw.venue,
        subtitle: nextEventRaw.title ? nextEventRaw.venue : '',
        date: nextEventRaw.date.toLocaleDateString('pl-PL'),
        time: nextEventRaw.timeStart || 'TBA',
        venue: nextEventRaw.venue,
        schedule: [], // Schedule not in CalendarEvent type yet, leaving empty
        status: nextEventRaw.status === 'confirmed' ? 'confirmed' : 'pending',
        imageUrl: ""
      };
  } else {
      // Fallback if no events
      heroEvent = {
          title: "Brak nadchodzących wydarzeń",
          subtitle: "Zaplanuj coś w kalendarzu",
          date: "-",
          time: "-",
          venue: "-",
          schedule: [],
          status: 'pending',
          imageUrl: ""
      };
  }

  // 2. Upcoming List (Take next 4 after hero)
  const upcomingList: UpcomingEvent[] = futureEvents.slice(1, 5).map(e => ({
      id: e.id,
      date: e.date.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' }),
      day: e.date.toLocaleDateString('pl-PL', { weekday: 'short' }),
      title: e.title || e.type,
      location: e.venue
  }));

  return (
    <div className="max-w-screen-2xl mx-auto">
      <div className="mb-6 lg:mb-8 flex justify-between items-end">
        <div>
            <h2 className="text-2xl font-bold text-white">Pulpit</h2>
            <p className="text-slate-400 text-sm">Centrum dowodzenia.</p>
        </div>
      </div>

      {/* 12-Column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        
        {/* --- ROW 1: LOGISTICS --- */}
        
        {/* Hero Card - 2/3 Width (8 cols) */}
        <div className="lg:col-span-8 min-h-[22rem]">
          <EventCard event={heroEvent} />
        </div>

        {/* Upcoming List - 1/3 Width (4 cols) */}
        <div className="lg:col-span-4 min-h-[22rem]">
          <UpcomingEvents events={upcomingList} />
        </div>


        {/* --- ROW 2: OPERATIONAL --- */}
        
        {/* Widget A: Recent Music (4 cols) */}
        <div className="lg:col-span-4 min-h-[16rem]">
          <RecentMusicWidget songs={songs} onNavigate={() => onNavigate('muzyka')} />
        </div>

        {/* Widget B: Notice Board (Expanded) (4 cols) */}
        <div className="lg:col-span-4 min-h-[16rem]">
          <NoticeBoard />
        </div>

        {/* Widget C: Quick Actions (4 cols) */}
        <div className="lg:col-span-4 min-h-[16rem]">
          <QuickActions 
            onNewEvent={() => onNavigate('kalendarz')}
            onNewSong={() => onNavigate('muzyka')}
          />
        </div>

      </div>
    </div>
  );
};