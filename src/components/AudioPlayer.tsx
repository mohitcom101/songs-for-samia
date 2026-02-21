'use client';

import React, { useState, useRef } from 'react';

interface AudioPlayerProps {
    src: string;
    artist: string;
    duration?: string;
    theme?: 'dark' | 'light' | 'mocha' | 'espresso' | 'caramel';
}

export default function AudioPlayer({ src, artist, duration = "3:05", theme = 'mocha' }: AudioPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
            setProgress(currentProgress);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
    };

    const getThemeStyles = () => {
        switch (theme) {
            case 'mocha':
                return {
                    container: "bg-espresso/50 border-t border-white/5",
                    btn: "bg-terracotta hover:bg-burnt-orange",
                    text: "text-gold-light/60",
                    progressBg: "bg-espresso/60",
                    progressBar: "bg-terracotta"
                };
            case 'espresso':
                return {
                    container: "bg-black/30 border-t border-white/5",
                    btn: "bg-terracotta hover:bg-burnt-orange",
                    text: "text-cream/40",
                    progressBg: "bg-white/5",
                    progressBar: "bg-burnt-orange"
                };
            case 'caramel':
                return {
                    container: "mt-12",
                    btn: "bg-mocha text-gold-light hover:bg-espresso",
                    text: "text-chocolate/50",
                    progressBg: "bg-chocolate/10",
                    progressBar: "bg-terracotta"
                };
            default:
                return {
                    container: "bg-espresso/50 border-t border-white/5",
                    btn: "bg-terracotta hover:bg-burnt-orange",
                    text: "text-gold-light/60",
                    progressBg: "bg-espresso/60",
                    progressBar: "bg-terracotta"
                };
        }
    };

    const styles = getThemeStyles();

    return (
        <div className={`px-8 py-6 flex items-center gap-6 ${styles.container}`}>
            <audio
                ref={audioRef}
                src={src}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
            />
            <button
                onClick={togglePlay}
                className={`w-14 h-14 rounded-full flex items-center justify-center text-cream transition-all shadow-lg hover:scale-105 ${styles.btn}`}
            >
                <span className="material-symbols-outlined fill-1 text-3xl">
                    {isPlaying ? 'pause' : 'play_arrow'}
                </span>
            </button>

            <div className="flex-1 space-y-3">
                <div className={`flex justify-between text-xs font-bold uppercase tracking-widest ${styles.text}`}>
                    <span className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">music_note</span>
                        {artist}
                    </span>
                    <span>{duration}</span>
                </div>
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${styles.progressBg}`}>
                    <div
                        className={`h-full transition-all duration-100 ease-linear rounded-full relative ${styles.progressBar}`}
                        style={{ width: `${progress}%` }}
                    >
                        {theme === 'mocha' && (
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-cream rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
