-- Clubs table
CREATE TABLE IF NOT EXISTS clubs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'Academic',
  logo_emoji TEXT DEFAULT '🎯',
  cover_color TEXT DEFAULT 'from-emerald-500 to-teal-600',
  member_count INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  instagram TEXT,
  discord TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  location TEXT,
  event_type TEXT DEFAULT 'Event',
  color TEXT DEFAULT 'bg-green-500',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Members table
CREATE TABLE IF NOT EXISTS members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  user_name TEXT,
  role TEXT DEFAULT 'member',
  status TEXT DEFAULT 'active',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed some clubs
INSERT INTO clubs (name, slug, description, category, logo_emoji, cover_color, member_count, is_featured, location) VALUES
('Coding Club', 'coding-club', 'A community for programmers and tech enthusiasts to learn, collaborate, and build projects together.', 'Academic', '💻', 'from-blue-500 to-indigo-600', 124, true, 'Engineering Building Room 301'),
('Photography Society', 'photography-society', 'Capture moments and explore the art of photography with fellow enthusiasts.', 'Arts', '📷', 'from-pink-500 to-rose-500', 89, false, 'Arts Center Room 105'),
('Basketball Team', 'basketball-team', 'Competitive and recreational basketball for all skill levels.', 'Sports', '🏀', 'from-orange-500 to-amber-500', 45, false, 'Recreation Center Court A'),
('Debate Club', 'debate-club', 'Sharpen your argumentation skills and engage in thought-provoking discussions.', 'Academic', '🎤', 'from-purple-500 to-violet-500', 67, false, 'Humanities Building Room 210'),
('Music Club', 'music-club', 'For musicians and music lovers to perform, learn, and jam together.', 'Arts', '🎵', 'from-green-500 to-emerald-500', 156, false, 'Music Hall Room 102'),
('DC Anime United', 'dc-anime-united', 'A community for anime enthusiasts to connect, watch, and discuss their favorite series.', 'Arts', '🎌', 'from-emerald-500 to-teal-600', 156, true, 'Student Center Room 204');

-- Seed some events
INSERT INTO events (club_id, title, description, event_date, event_time, location, event_type, color) VALUES
((SELECT id FROM clubs WHERE slug = 'dc-anime-united'), 'Weekly Screening: Attack on Titan', 'Join us for our weekly anime screening!', '2026-02-15', '14:00:00', 'Student Center Room 204', 'Screening', 'bg-red-500'),
((SELECT id FROM clubs WHERE slug = 'dc-anime-united'), 'Manga Drawing Workshop', 'Learn to draw manga-style art', '2026-02-18', '15:00:00', 'Arts Center Room 105', 'Workshop', 'bg-sky-500'),
((SELECT id FROM clubs WHERE slug = 'coding-club'), 'Hackathon 2026', '24-hour coding challenge', '2026-02-20', '18:00:00', 'Engineering Building', 'Competition', 'bg-blue-500'),
((SELECT id FROM clubs WHERE slug = 'photography-society'), 'Campus Photo Walk', 'Explore campus and practice photography', '2026-02-16', '10:00:00', 'Main Quad', 'Event', 'bg-pink-500');
