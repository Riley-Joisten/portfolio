'use client';

import { useState, useEffect } from 'react';
import { 
  Users, Calendar as CalendarIcon, ChevronRight, 
  Clock, MapPin, ExternalLink, LogOut 
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { createClient } from '@/utils/supabase/client';

type Club = {
  id: string; slug: string; name: string; category: string;
  logo_path: string | null; member_count: number;
};

type Event = {
  id: string; title: string; event_date: string; 
  event_time: string; event_type: string;
  clubs: { name: string; slug: string };
};

const supabase = createClient();

export default function Dashboard() {
  const [joinedClubs, setJoinedClubs] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [userName, setUserName] = useState('Student');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserName(user.email?.split('@')[0] || 'Student');
        
        // 1. Fetch Clubs user has joined
        const { data: membership } = await supabase
          .from('club_members')
          .select('clubs(*)')
          .eq('user_id', user.id);
        
        if (membership) setJoinedClubs(membership.map(m => m.clubs));

        // 2. Fetch Events (Dynamic)
        const { data: events } = await supabase
          .from('events')
          .select('*, clubs(name, slug)')
          .gte('event_date', new Date().toISOString().split('T')[0])
          .order('event_date', { ascending: true })
          .limit(5);
        
        if (events) setUpcomingEvents(events as any);
      }
      setLoading(false);
    }
    loadDashboardData();
  }, []);

  const getImageUrl = (path: string | null) => {
    if (!path) return null;
    return supabase.storage.from('logos').getPublicUrl(path).data.publicUrl;
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A]">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-10">
        
        {/* Simple Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight uppercase italic">Portal / {userName}</h1>
            <p className="text-gray-500 font-medium mt-1">DCSA Club Management System</p>
          </div>
          <a href="/search" className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-green-600 hover:text-black transition-all">
            Find New Clubs
          </a>
        </div>

        {/* Essential Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white border-2 border-black p-8 rounded-3xl flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Clubs Joined</p>
              <p className="text-5xl font-black">{joinedClubs.length}</p>
            </div>
            <Users className="w-12 h-12 text-green-600" />
          </div>
          <div className="bg-white border-2 border-black p-8 rounded-3xl flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Upcoming Events</p>
              <p className="text-5xl font-black">{upcomingEvents.length}</p>
            </div>
            <CalendarIcon className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Events Calendar List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-green-600"></span>
              Event Schedule
            </h2>
            
            <div className="space-y-4">
              {upcomingEvents.length > 0 ? upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white border border-gray-200 p-6 rounded-2xl flex items-center gap-6 hover:border-black transition-all group">
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs font-black uppercase text-gray-400">
                      {new Date(event.event_date).toLocaleDateString('en-US', { month: 'short' })}
                    </p>
                    <p className="text-2xl font-black leading-none">
                      {new Date(event.event_date).toLocaleDateString('en-US', { day: '2-digit' })}
                    </p>
                  </div>
                  <div className="flex-1 border-l pl-6 border-gray-100">
                    <p className="text-[10px] font-black text-green-600 uppercase mb-1 tracking-widest">{event.event_type}</p>
                    <h3 className="text-lg font-bold group-hover:underline cursor-pointer">{event.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 font-medium">
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {event.event_time}</span>
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {event.clubs.name}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-black" />
                </div>
              )) : (
                <div className="bg-gray-50 rounded-2xl p-12 text-center border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold uppercase tracking-widest">No Events Scheduled</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: My Clubs */}
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-black"></span>
              My Memberships
            </h2>
            <div className="space-y-3">
              {joinedClubs.length > 0 ? joinedClubs.map((club) => (
                <a 
                  key={club.id} 
                  href={`/club/${club.slug}`}
                  className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:scale-[1.02] transition-all"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                    {getImageUrl(club.logo_path) ? (
                      <img src={getImageUrl(club.logo_path)!} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-black text-gray-300 text-xs">NA</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm leading-none">{club.name}</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">{club.category}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-300" />
                </a>
              )) : (
                <p className="text-sm text-gray-400 font-medium bg-gray-50 p-6 rounded-2xl text-center">
                  You haven't joined any clubs yet.
                </p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 p-6 bg-black rounded-3xl text-white">
              <h3 className="font-black uppercase text-xs tracking-widest text-green-500 mb-4">Account</h3>
              <button 
                onClick={() => supabase.auth.signOut().then(() => window.location.href = '/login')}
                className="w-full flex items-center justify-between font-bold text-sm hover:text-green-500 transition-colors"
              >
                Sign Out
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}