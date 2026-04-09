'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';
import { createClient } from '@/utils/supabase/client';

type Club = {
  id: string;
  slug: string;
  name: string;
  category: string;
  logo_code: string;    // Used for fallback initials
  logo_path: string | null; // Used for image
  cover_color: string;  // Used for fallback gradient
  cover_path: string | null; // Used for image
  member_count: number;
};

export default function SearchPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  const getImageUrl = (path: string | null) => {
    if (!path) return null;
    // Replace 'logos' with your actual bucket name if different
    const { data } = supabase.storage.from('logos').getPublicUrl(path);
    return data.publicUrl;
  };

  useEffect(() => {
    async function loadClubs() {
      setLoading(true);
      const { data } = await supabase.from('clubs').select('*');
      if (data) setClubs(data);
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
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Find DCSA Clubs</h1>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clubs..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        {loading ? (
          <div className="text-center py-12"><div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full mx-auto"></div></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredClubs.map((club) => {
              const logoUrl = getImageUrl(club.logo_path);
              const coverUrl = getImageUrl(club.cover_path);

              return (
                <a key={club.id} href={`/club/${club.slug}`} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                  <div className="h-24 relative bg-gray-200">
                    {coverUrl ? (
                      <img src={coverUrl} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-r ${club.cover_color}`} />
                    )}
                  </div>
                  <div className="p-4 -mt-10">
                    <div className="flex items-center mb-3">
                      <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center overflow-hidden border-2 border-white">
                        {logoUrl ? (
                          <img src={logoUrl} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <span className="text-xl font-bold text-gray-700">{club.logo_code}</span>
                        )}
                      </div>
                      <div className="ml-3 mt-8">
                        <h3 className="font-bold text-gray-800">{club.name}</h3>
                        <span className="text-xs text-gray-500">{club.category}</span>
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}