'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';
import { createClient } from '@/utils/supabase/client';
import { Search as SearchIcon, Users, ArrowRight } from 'lucide-react';

const categories = ['All', 'Academic', 'Arts', 'Sports', 'Social', 'Religious'];

type Club = {
  id: string;
  slug: string;
  name: string;
  category: string;
  logo_code: string;
  logo_path: string | null;
  cover_color: string;
  cover_path: string | null;
  member_count: number;
};

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  const getImageUrl = (path: string | null) => {
    if (!path) return null;
    const { data } = supabase.storage.from('logos').getPublicUrl(path);
    return data.publicUrl;
  };

  useEffect(() => {
    async function loadClubs() {
      setLoading(true);
      
      // FIX: We fetch the club data AND the real-time count of members from the join table
      const { data, error } = await supabase
        .from('clubs')
        .select(`
          *,
          club_members(count)
        `)
        .order('name', { ascending: true });

      if (data) {
        // We map the data so 'member_count' uses the actual count from the database
        const formattedClubs = data.map((club: any) => ({
          ...club,
          member_count: club.club_members?.[0]?.count || 0
        }));
        setClubs(formattedClubs);
      }
      
      if (error) console.error("Fetch error:", error);
      setLoading(false);
    }
    loadClubs();
  }, []);

  const filteredClubs = clubs.filter((club) => {
    const matchesSearch = club.name?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-black">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-black italic uppercase tracking-tighter mb-2">Explore / Clubs</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Discover your community at Durham College</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white border-2 border-black rounded-[32px] p-8 mb-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="relative mb-8">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by club name..."
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-green-600 rounded-2xl outline-none font-bold transition-all"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all border-2 ${
                  selectedCategory === cat
                    ? 'bg-black text-white border-black'
                    : 'bg-transparent text-gray-400 border-gray-100 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClubs.map((club) => {
              const logoUrl = getImageUrl(club.logo_path);
              const coverUrl = getImageUrl(club.cover_path);

              return (
                <a 
                  key={club.id} 
                  href={`/club/${club.slug}`} 
                  className="group bg-white border-2 border-gray-100 rounded-[40px] overflow-hidden hover:border-black transition-all hover:translate-y-[-4px]"
                >
                  {/* Card Cover */}
                  <div className="h-32 relative bg-gray-100 overflow-hidden">
                    {coverUrl ? (
                      <img src={coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br from-gray-100 to-gray-200`} />
                    )}
                    <div className="absolute inset-0 bg-black/5" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 -mt-12 relative z-10">
                    <div className="w-20 h-20 bg-white border-4 border-white rounded-3xl shadow-xl overflow-hidden mb-4">
                      {logoUrl ? (
                        <img src={logoUrl} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-black text-gray-200 text-xl">{club.logo_code}</div>
                      )}
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-black uppercase italic leading-none mb-1 group-hover:text-green-600 transition-colors">
                        {club.name}
                      </h3>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{club.category}</span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <Users className="w-4 h-4" />
                        <span className="text-xs font-bold">{club.member_count} Members</span>
                      </div>
                      <div className="bg-black text-white p-2 rounded-xl group-hover:bg-green-600 group-hover:text-black transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredClubs.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-black uppercase italic text-xl">No clubs found matching your search</p>
          </div>
        )}
      </main>
    </div>
  );
}