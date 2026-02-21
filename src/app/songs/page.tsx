'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LyricCard from '@/components/LyricCard';
import { songs } from '@/data/songs';

export default function SongsPage() {
    return (
        <div className="bg-cream text-chocolate min-h-screen selection:bg-terracotta/30 custom-scrollbar">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full bg-cream/80 backdrop-blur-md border-b border-caramel/10">
                <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-terracotta text-3xl">auto_stories</span>
                            <h1 className="text-2xl font-display font-semibold tracking-tight text-chocolate">For Samia</h1>
                        </Link>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-caramel/5 transition-colors text-mocha">
                            <span className="material-symbols-outlined text-2xl">search</span>
                            <span className="text-sm font-medium">Search Library</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-8 py-12 space-y-16">
                <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <h2 className="text-4xl font-display font-bold text-chocolate">All Songs</h2>
                        <div className="h-px flex-1 bg-caramel/20"></div>
                    </div>
                    <p className="text-xl italic text-mocha max-w-2xl">
                        A complete collection of every melody that whispered a story.
                    </p>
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
            </main>

            {/* Side Navigation */}
            <nav className="fixed right-10 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-50 hidden md:flex">
                <Link href="/" className="w-14 h-14 rounded-full bg-white text-mocha border border-caramel/20 hover:border-terracotta transition-all shadow-lg group relative flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">home</span>
                    <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-cream text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Home Feed</span>
                </Link>
                <button className="w-14 h-14 rounded-full bg-white text-mocha border border-caramel/20 hover:border-terracotta transition-all shadow-lg group relative flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">collections_bookmark</span>
                    <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-cream text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Your Library</span>
                </button>
                <Link href="/songs" className="w-14 h-14 rounded-full bg-espresso text-cream hover:bg-mocha transition-all shadow-2xl group relative flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">music_note</span>
                    <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-espresso text-[10px] uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">All Songs</span>
                </Link>
            </nav>
        </div>
    );
}
