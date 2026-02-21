'use client';

import React from 'react';
import { motion } from 'framer-motion';
import AudioPlayer from './AudioPlayer';

interface LyricCardProps {
    title?: string;
    artist: string;
    originalLyrics: string[];
    translatedLyrics: string[];
    audioSrc: string;
    index: number;
    originalLang: string;
    variant?: 'mocha' | 'espresso' | 'caramel';
    imageSrc?: string;
    isRightToLeft?: boolean;
}

export default function LyricCard({
    title,
    artist,
    originalLyrics,
    translatedLyrics,
    audioSrc,
    index,
    originalLang,
    variant = 'mocha',
    imageSrc,
    isRightToLeft = false
}: LyricCardProps) {

    const renderLineByLine = (originalColor: string, translationColor: string) => {
        return originalLyrics.map((line, i) => {
            // Check if line is empty (separator)
            if (!line.trim() && !translatedLyrics[i]?.trim()) {
                return <div key={i} className="h-6" />;
            }

            return (
                <div key={i} className="mb-6 last:mb-0">
                    <div className="flex flex-col gap-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest opacity-40 ${originalColor}`}>
                            Original • {originalLang}
                        </span>
                        <p className={`text-2xl font-medium leading-relaxed ${originalColor} ${isRightToLeft ? 'text-right text-3xl' : ''}`} dir={isRightToLeft ? 'rtl' : 'ltr'}>
                            {line}
                        </p>
                    </div>
                    <div className="flex flex-col gap-1 mt-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest opacity-40 ${translationColor}`}>
                            Translation • English
                        </span>
                        <p className={`text-xl italic font-light leading-relaxed ${translationColor}`}>
                            {translatedLyrics[i] || ""}
                        </p>
                    </div>
                </div>
            );
        });
    };

    if (variant === 'caramel') {
        return (
            <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-caramel rounded-3xl overflow-hidden shadow-2xl transition-all hover:shadow-caramel/20 flex flex-col lg:col-span-2 group"
            >
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative h-64 md:h-auto overflow-hidden">
                        <div className="absolute inset-0 bg-espresso/20 group-hover:bg-espresso/10 transition-colors z-10"></div>
                        {imageSrc && (
                            <img
                                alt={title || "Song Art"}
                                className="w-full h-full object-cover grayscale brightness-75 transition-transform duration-700 group-hover:scale-105"
                                src={imageSrc}
                            />
                        )}
                        <div className="absolute top-6 left-6 z-20">
                            <span className="text-cream text-[10px] font-bold uppercase tracking-[0.2em] bg-terracotta px-4 py-2 rounded-full shadow-2xl">
                                Recent Addition
                            </span>
                        </div>
                    </div>
                    <div className="flex-1 p-10 flex flex-col justify-between">
                        <div className="space-y-2">
                            {renderLineByLine("text-chocolate", "text-chocolate/80")}
                        </div>
                        <div className="mt-12">
                            <AudioPlayer src={audioSrc} artist={artist} theme="caramel" />
                        </div>
                    </div>
                </div>
            </motion.article>
        );
    }

    const bgClass = variant === 'mocha' ? 'bg-mocha hover:shadow-mocha/20' : 'bg-espresso hover:shadow-espresso/20';
    const originalColor = "text-cream";
    const translationColor = variant === 'mocha' ? "text-gold-light/90" : "text-cream/90";

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`${bgClass} rounded-3xl overflow-hidden shadow-2xl transition-all flex flex-col group`}
        >
            <div className="p-10 flex-1 space-y-8">
                {renderLineByLine(originalColor, translationColor)}
            </div>
            <AudioPlayer src={audioSrc} artist={artist} theme={variant} />
        </motion.article>
    );
}
