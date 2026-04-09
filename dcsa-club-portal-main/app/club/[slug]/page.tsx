'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { 
  Users, MessageSquare, Calendar, Send, 
  Hash, LogOut, X, MapPin, Clock, ExternalLink, CheckCircle, Info, CornerDownRight
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import { createClient } from '@/utils/supabase/client';

const supabase = createClient();

export default function ClubPage() {
  const { slug } = useParams();
  const [club, setClub] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [userRSVPs, setUserRSVPs] = useState<string[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isMember, setIsMember] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [newPost, setNewPost] = useState('');
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, [slug]);

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);

    // 1. Fetch Club
    const { data: clubData } = await supabase.from('clubs').select('*').eq('slug', slug).single();
    if (!clubData) return;

    // 2. Fetch Actual Member Count (Prevents the 0 flicker)
    const { count } = await supabase.from('club_members').select('*', { count: 'exact', head: true }).eq('club_id', clubData.id);
    
    setClub({ ...clubData, member_count: count || 0 });

    if (user) {
      const { data: memberData } = await supabase.from('club_members').select('*').eq('club_id', clubData.id).eq('user_id', user.id).single();
      setIsMember(!!memberData);
      
      const { data: rsvpData } = await supabase.from('event_rsvps').select('event_id').eq('user_id', user.id);
      setUserRSVPs(rsvpData?.map(r => r.event_id) || []);
    }

    const { data: eventData } = await supabase.from('events').select('*').eq('club_id', clubData.id).order('event_date', { ascending: true });
    setEvents(eventData || []);

    const { data: postData } = await supabase.from('club_messages').select('*, club_post_comments(*)').eq('club_id', clubData.id).order('created_at', { ascending: false });
    setPosts(postData || []);
    
    setLoading(false);
  }

  const handleJoin = async () => {
    if (!user) return alert('Login to join');
    await supabase.from('club_members').insert({ club_id: club.id, user_id: user.id });
    loadData(); // Re-fetch all data including count
  };

  const handleLeave = async () => {
    if (!confirm('Leave this club?')) return;
    await supabase.from('club_members').delete().eq('club_id', club.id).eq('user_id', user.id);
    loadData();
  };

  const handleRSVP = async (eventId: string) => {
    if (!user) return alert('Login to RSVP');
    const { error } = await supabase.from('event_rsvps').insert({ event_id: eventId, user_id: user.id });
    if (!error) loadData();
  };

  const handleAddComment = async (postId: string) => {
    const content = commentText[postId];
    if (!content?.trim()) return;
    await supabase.from('club_post_comments').insert({ post_id: postId, user_id: user.id, user_email: user.email, content: content });
    setCommentText({ ...commentText, [postId]: '' });
    loadData();
  };

  const getImageUrl = (path: string | null) => {
    if (!path) return null;
    return supabase.storage.from('logos').getPublicUrl(path).data.publicUrl;
  };

  if (loading) return <div className="p-20 text-center font-black">LOADING...</div>;

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col">
      <Navbar />

      {/* EVENT MODAL */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[40px] w-full max-w-lg overflow-hidden border-2 border-black">
            <div className="h-32 bg-green-500 p-8 flex justify-between items-start">
              <div className="text-black font-black uppercase italic text-2xl tracking-tighter">Event Details</div>
              <button onClick={() => setSelectedEvent(null)} className="bg-black text-white p-2 rounded-full"><X className="w-5 h-5"/></button>
            </div>
            <div className="p-8 space-y-6">
              <h3 className="text-3xl font-black italic uppercase leading-none">{selectedEvent.title}</h3>
              <div className="space-y-3 font-bold text-gray-600">
                <div className="flex items-center gap-3"><Calendar className="w-5 h-5 text-green-600"/> {new Date(selectedEvent.event_date).toDateString()}</div>
                <div className="flex items-center gap-3"><Clock className="w-5 h-5 text-green-600"/> {selectedEvent.event_time}</div>
                <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-green-600"/> {selectedEvent.location || 'Student Center'}</div>
              </div>
              <p className="text-gray-500 leading-relaxed py-4 border-t border-gray-100">{selectedEvent.description || 'Join us for this event!'}</p>
              <button 
                onClick={() => handleRSVP(selectedEvent.id)}
                disabled={userRSVPs.includes(selectedEvent.id)}
                className={`w-full py-4 rounded-2xl font-black transition-all ${userRSVPs.includes(selectedEvent.id) ? 'bg-green-100 text-green-700' : 'bg-black text-white hover:bg-green-600 hover:text-black'}`}
              >
                {userRSVPs.includes(selectedEvent.id) ? 'RSVP CONFIRMED' : 'RSVP TO EVENT'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="relative">
        <div className="h-64 md:h-80 w-full bg-gray-200 overflow-hidden">
          <img src={getImageUrl(club.cover_path) || ''} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-end gap-6 -mt-20 md:-mt-24 mb-10">
            <div className="w-40 h-40 md:w-48 md:h-48 bg-white border-[6px] border-white shadow-2xl rounded-[32px] overflow-hidden flex-shrink-0">
              <img src={getImageUrl(club.logo_path) || ''} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 pb-4">
              <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-black leading-none">{club.name}</h1>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-green-600 font-black tracking-widest text-[10px] uppercase bg-green-50 px-3 py-1 rounded-full">{club.category}</span>
                <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{club.member_count} Members</span>
              </div>
            </div>
            <div className="pb-4">
              {isMember ? (
                <button onClick={handleLeave} className="bg-white border-2 border-black text-black px-8 py-3 rounded-full font-black text-sm hover:bg-red-50">LEAVE CLUB</button>
              ) : (
                <button onClick={handleJoin} className="bg-black text-white px-10 py-4 rounded-full font-black text-sm hover:bg-green-600 hover:text-black shadow-xl">JOIN CLUB</button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 max-w-[1400px] mx-auto w-full px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <section className="bg-white border-2 border-black p-8 rounded-[40px]">
              <h2 className="text-xl font-black uppercase italic flex items-center gap-2 mb-4 tracking-tight"><Info className="w-5 h-5 text-green-600" /> About Us</h2>
              <p className="text-gray-600 font-medium leading-relaxed text-lg">{club.description || 'Welcome to the club!'}</p>
            </section>

            {isMember ? (
              <section className="space-y-8">
                <h2 className="text-xl font-black uppercase italic flex items-center gap-2 tracking-tight"><MessageSquare className="w-5 h-5 text-green-600" /> Member Feed</h2>
                <form onSubmit={async (e) => {
                  e.preventDefault(); if (!newPost.trim()) return;
                  await supabase.from('club_messages').insert({ club_id: club.id, user_id: user.id, user_email: user.email, content: newPost });
                  setNewPost(''); loadData();
                }} className="bg-white border border-gray-200 p-5 rounded-3xl shadow-sm flex gap-4">
                  <input value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Say something..." className="flex-1 outline-none font-medium text-sm" />
                  <button className="bg-green-600 p-3 rounded-2xl hover:bg-black group transition-all"><Send className="w-5 h-5 text-black group-hover:text-green-600" /></button>
                </form>

                <div className="space-y-6">
                  {posts.map((post) => (
                    <div key={post.id} className="bg-white border border-gray-100 rounded-[32px] shadow-sm overflow-hidden">
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-black text-xs">{post.user_email?.[0].toUpperCase()}</div>
                          <div>
                            <p className="font-black text-xs uppercase italic">{post.user_email?.split('@')[0]}</p>
                            <span className="text-[9px] font-bold text-gray-300 uppercase">{new Date(post.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">{post.content}</p>
                      </div>

                      {/* REPLY SYSTEM */}
                      <div className="bg-gray-50 p-6 border-t border-gray-100 space-y-4">
                        {post.club_post_comments?.map((comment: any) => (
                          <div key={comment.id} className="flex gap-3">
                            <CornerDownRight className="w-4 h-4 text-gray-300 mt-1" />
                            <div className="flex-1 bg-white p-3 rounded-2xl border border-gray-100">
                              <p className="text-[10px] font-black text-green-600 uppercase italic">@{comment.user_email?.split('@')[0]}</p>
                              <p className="text-xs font-medium text-gray-700 mt-1">{comment.content}</p>
                            </div>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <input 
                            value={commentText[post.id] || ''} 
                            onChange={(e) => setCommentText({ ...commentText, [post.id]: e.target.value })}
                            placeholder="Add a reply..." 
                            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs outline-none focus:border-green-600" 
                          />
                          <button onClick={() => handleAddComment(post.id)} className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black">REPLY</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 p-16 rounded-[40px] text-center">
                <h3 className="text-2xl font-black uppercase italic mb-2">Member Feed Hidden</h3>
                <button onClick={handleJoin} className="bg-black text-white px-8 py-3 rounded-full font-black text-xs hover:bg-green-600 hover:text-black transition-all">JOIN NOW</button>
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-sm">
              <h3 className="font-black uppercase text-xs tracking-widest mb-6 italic">Events Schedule</h3>
              <div className="space-y-4">
                {events.map(ev => (
                  <button key={ev.id} onClick={() => setSelectedEvent(ev)} className="w-full text-left border-l-4 border-green-600 pl-4 py-3 hover:bg-gray-50 rounded-r-2xl group transition-all">
                    <p className="text-[10px] font-black text-gray-400 uppercase">{new Date(ev.event_date).toDateString()}</p>
                    <p className="text-sm font-black italic uppercase mt-1 group-hover:text-green-600">{ev.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                       {userRSVPs.includes(ev.id) && <CheckCircle className="w-3 h-3 text-green-600"/>}
                       <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">{userRSVPs.includes(ev.id) ? "RSVP'd" : "Details →"}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-black rounded-[32px] p-8 text-white relative overflow-hidden group">
              <h3 className="font-black text-[10px] text-green-500 uppercase tracking-widest mb-6 italic">Leadership</h3>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center font-black text-black italic text-xl">
                  {club.leader_name?.charAt(0) || 'L'}
                </div>
                <div>
                  <p className="font-black text-lg leading-none">{club.leader_name || 'TBA'}</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Club President</p>
                </div>
              </div>
              {club.discord_link && (
                <a href={club.discord_link} target="_blank" className="mt-8 flex items-center justify-center gap-2 bg-[#5865F2] py-4 rounded-2xl font-black text-[10px] hover:scale-[1.02] transition-all relative z-10">
                  DISCORD SERVER <ExternalLink className="w-3 h-3"/>
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}