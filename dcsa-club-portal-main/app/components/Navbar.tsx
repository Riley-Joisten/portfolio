'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { User } from '@supabase/supabase-js';

// 1. Logo Component
const Logo = () => (
  <Link href="/" className="flex items-center">
    <span className="self-center text-2xl font-semibold whitespace-nowrap text-green-600">
      Campus<span className="text-gray-900">Connect</span>
    </span>
  </Link>
);

// 2. Search Bar Component
const SearchBar = () => (
  <div className="hidden md:block w-1/3"> 
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
        </svg>
      </div>
      <input 
        type="search" 
        className="block w-full p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-green-500 focus:border-green-500" 
        placeholder="Search..." 
      />
    </div>
  </div>
);

// 3. User Dropdown Component
const UserDropdown = ({ user }: { user: User }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const menuLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Settings", href: "/settings" },
  ];

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative ml-3" ref={menuRef}>
      <button 
        onClick={toggleDropdown}
        className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300"
      >
        <span className="sr-only">Open user menu</span>
        <div className="relative w-10 h-10 overflow-hidden bg-gray-100 rounded-full flex items-center justify-center">
           <span className="font-medium text-gray-600 dark:text-gray-300">
             {user.email?.charAt(0).toUpperCase()}
           </span>
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="px-4 py-3 border-b">
            <p className="text-sm text-gray-900">Signed in as</p>
            <p className="text-sm font-medium text-gray-500 truncate">{user.email}</p>
          </div>
          
          <ul className="py-1">
            {menuLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <button 
                onClick={handleSignOut}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                Sign out
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

// 4. Main Navbar Component
export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    }
    getUser();
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-2.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between mx-auto max-w-screen-xl">
        <Logo />
        <SearchBar />
        <div className="flex items-center">
          {loading ? (
             <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
          ) : user ? (
            <UserDropdown user={user} />
          ) : (
            <Link 
              href="/login" 
              className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 focus:outline-none"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}