'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import LyricCard from '@/components/LyricCard';
import { songs } from '@/data/songs';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Filter songs based on search query
  const filteredSongs = songs.filter(song =>
    song.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-cream text-chocolate min-h-screen selection:bg-terracotta/30 custom-scrollbar">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-cream/80 backdrop-blur-md border-b border-caramel/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-terracotta text-3xl">auto_stories</span>
            <h1 className="text-2xl font-display font-semibold tracking-tight text-chocolate">MochaMelodies</h1>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-md justify-end">
            <div className={`relative flex items-center transition-all duration-300 ${isSearching ? 'w-full' : 'w-10 overflow-hidden md:w-64'}`}>
              <span className="material-symbols-outlined absolute left-3 text-mocha pointer-events-none">search</span>
              <input
                type="text"
                placeholder="Search songs or artists..."
                onFocus={() => setIsSearching(true)}
                onBlur={() => searchQuery === '' && setIsSearching(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                value={searchQuery}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-caramel/5 border border-caramel/10 focus:border-terracotta/40 focus:outline-none text-sm font-medium transition-all"
              />
            </div>
            <button className="p-2.5 rounded-full border border-caramel/20 hover:border-terracotta/40 transition-colors">
              <span className="material-symbols-outlined text-terracotta">favorite</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-16">
        <AnimatePresence mode="wait">
          {searchQuery === '' ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              {/* Hero Section */}
              <section className="relative overflow-hidden rounded-3xl bg-beige/40 border border-caramel/20 p-12 md:p-16 flex flex-col items-center text-center">
                <div className="absolute top-0 left-0 p-8 opacity-5 pointer-events-none">
                  <span className="material-symbols-outlined text-[12rem] text-mocha">format_quote</span>
                </div>
                <div className="relative z-10 max-w-3xl space-y-8">
                  <div className="flex items-center justify-center gap-4 text-terracotta uppercase tracking-[0.3em] text-xs font-bold">
                    <span className="w-12 h-[1px] bg-terracotta/40"></span>
                    Lyric of the Day
                    <span className="w-12 h-[1px] bg-terracotta/40"></span>
                  </div>
                  <blockquote className="text-4xl md:text-6xl italic font-display leading-[1.2] text-chocolate">
                    "Your soul is a chosen landscape where charming masqueraders and dancers move..."
                  </blockquote>
                  <div className="flex flex-col items-center gap-6 pt-8">
                    <cite className="not-italic">
                      <span className="block text-chocolate font-bold text-xl">Paul Verlaine</span>
                      <span className="text-mocha/80 italic text-lg">Clair de Lune</span>
                    </cite>
                  </div>
                </div>
              </section>

              {/* Collection Section */}
              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <h2 className="text-sm uppercase tracking-[0.4em] font-bold text-mocha/60 whitespace-nowrap">Your Collection</h2>
                  <div className="h-px w-full bg-caramel/20"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {songs.map((song, index) => (
                    <LyricCard
                      key={index}
                      {...song}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="search-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              <div className="flex items-center gap-6">
                <h2 className="text-2xl font-display font-bold text-chocolate">
                  Searching for "<span className="text-terracotta italic">{searchQuery}</span>"
                </h2>
                <div className="h-px flex-1 bg-caramel/20"></div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-sm text-mocha hover:text-terracotta transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-lg">close</span> Clear
                </button>
              </div>

              {filteredSongs.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filteredSongs.map((song, index) => (
                    <LyricCard
                      key={index}
                      {...song}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center space-y-4">
                  <span className="material-symbols-outlined text-6xl text-caramel/30">search_off</span>
                  <p className="text-xl text-mocha italic">No melodies found matching your heart's request.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="py-20 border-t border-caramel/10 text-center space-y-6">
          <div className="inline-flex items-center gap-6 text-caramel">
            <span className="h-[1px] w-20 bg-caramel/20"></span>
            <span className="material-symbols-outlined text-terracotta scale-125">auto_awesome</span>
            <span className="h-[1px] w-20 bg-caramel/20"></span>
          </div>
          <p className="text-xl italic text-mocha font-medium max-w-lg mx-auto leading-relaxed">
            Curated with love for a friend who finds music in everything.
          </p>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.4em] text-mocha/40">Est. 2024 • Private Collection</p>
            <div className="flex justify-center gap-4 pt-4">
              <span className="material-symbols-outlined text-mocha/30 text-lg">ecg_heart</span>
              <span className="material-symbols-outlined text-mocha/30 text-lg">temp_preferences_custom</span>
              <span className="material-symbols-outlined text-mocha/30 text-lg">ink_pen</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Side Navigation */}
      <nav className="fixed right-10 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-50 hidden md:flex">
        <Link href="/" className="w-14 h-14 rounded-full bg-espresso text-cream hover:bg-mocha transition-all shadow-2xl group relative flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">home</span>
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Home Feed</span>
        </Link>
        <button className="w-14 h-14 rounded-full bg-white text-mocha border border-caramel/20 hover:border-terracotta transition-all shadow-lg group relative flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">collections_bookmark</span>
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-cream text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Your Library</span>
        </button>
        <Link href="/songs" className="w-14 h-14 rounded-full bg-white text-mocha border border-caramel/20 hover:border-terracotta transition-all shadow-lg group relative flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">music_note</span>
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-cream text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">All Songs</span>
        </Link>
      </nav>
    </div>
  );
}
