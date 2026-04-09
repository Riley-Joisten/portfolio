import { createClient } from '@/utils/supabase/client';

export interface Club {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  logo_emoji: string;
  cover_color: string;
  member_count: number;
  is_featured: boolean;
  instagram: string | null;
  discord: string | null;
  location: string | null;
  created_at: string;
}

export interface Event {
  id: string;
  club_id: string;
  title: string;
  description: string | null;
  event_date: string;
  event_time: string;
  location: string | null;
  event_type: string;
  color: string;
  club?: Club;
}

export async function getClubs(): Promise<Club[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('clubs')
    .select('*')
    .order('member_count', { ascending: false });
  
  if (error) {
    console.error('Error fetching clubs:', error);
    return [];
  }
  return data || [];
}

export async function getFeaturedClubs(): Promise<Club[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('clubs')
    .select('*')
    .eq('is_featured', true);
  
  if (error) {
    console.error('Error fetching featured clubs:', error);
    return [];
  }
  return data || [];
}

export async function getClubBySlug(slug: string): Promise<Club | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('clubs')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (error) {
    console.error('Error fetching club:', error);
    return null;
  }
  return data;
}

export async function getClubEvents(clubId: string): Promise<Event[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('club_id', clubId)
    .gte('event_date', new Date().toISOString().split('T')[0])
    .order('event_date', { ascending: true });
  
  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }
  return data || [];
}

export async function getAllUpcomingEvents(): Promise<Event[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .gte('event_date', new Date().toISOString().split('T')[0])
    .order('event_date', { ascending: true })
    .limit(10);
  
  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }
  return data || [];
}
