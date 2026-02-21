export interface Song {
    title?: string;
    artist: string;
    originalLyrics: string[];
    translatedLyrics: string[];
    audioSrc: string;
    originalLang: string;
    variant?: 'mocha' | 'espresso' | 'caramel';
    imageSrc?: string;
    isRightToLeft?: boolean;
}

export const songs: Song[] = [
    {
        title: "ISHQ",
        artist: "ISHQ by Nirvair Pannu",
        originalLang: "Punjabi",
        variant: 'mocha',
        originalLyrics: [
            "Ho Tu Kol Hove Chit Khirda Ae",
            "Bhave Do Pal Layi Aaya Kar",
            "Kinj Hasna Ae Kinj Vasna Ae",
            "Rabb Rangiye Ni Samjhaya Kar",
            "",
            "Mera Naa Leke Kuj Aakhya Tu",
            "Tere To’n Koyal’an Sangiyan Ne",
            "",
            "Uth Pehle Pehar Nu Haan Diye",
            "Tere Layi Khushiyan Mangiyan Ne"
        ],
        translatedLyrics: [
            "When you are near, my heart blossoms,",
            "even if you come only for a moment.",
            "Teach me how to smile, how to truly live,",
            "you who are colored by God’s own grace.",
            "",
            "When you say my name softly,",
            "even the cuckoos grow shy before you.",
            "",
            "I wake up in the early hours of the morning, my love,",
            "to pray for your happiness."
        ],
        audioSrc: "https://res.cloudinary.com/dyjjbp1nu/video/upload/v1771666881/ISHQ_WEB_rvfax8.mp4"
    },
    {
        title: "Akhan",
        artist: "Akhan by Nirvair Pannu",
        originalLang: "Punjabi",
        variant: 'espresso',
        originalLyrics: [
            "ਓ, ਕਦੇ ਦਿਲ ਵਿੱਚ ਤੂੰ ਆਵੇ,",
            "ਕਦੇ ਦਿਲ ਤੇਰੇ 'ਤੇ ਔਂਦਾ|",
            "ਮਨਮਾਨੀਆਂ ਕਰਾਵੇ ਹਣੀਆਂ",
            "ਓਏ ਹਨੀਆ ਤੂੰ ਕਿ ਚਾਹੁੰਦਾ?",
            "(ਓਏ ਹਣੀਆ ਤੂੰ ਕਿ ਚਾਹੁੰਦਾ?)",
            "ਕਿਹਦੇ ਵਰਗੀ ਮੈਂ ਤੈਨੂੰ ਕੇਹ ਦਿਆਂ?",
            "ਹਾਏ, ਦਵਾਂ ਮੈਂ ਮਿਸਾਲ ਕਿਸਦੀ?",
            "ਕਾਹਦਾ ਅੱਖਾਂ ਨੇ ਤੈਨੂੰ ਦੇਖਿਆ,",
            "ਹੁਣ ਅੱਖਾਂ ਵਿੱਚ ਤੂੰ ਦਿਸਦੀ|"
        ],
        translatedLyrics: [
            "Sometimes you enter my heart,",
            "sometimes my heart runs toward you.",
            "You make me act stubborn and restless —",
            "oh my love, what is it that you want?",
            "(Oh my love, what do you really want?)",
            "Who could I even compare you to?",
            "Whose example could I possibly give?",
            "Ever since my eyes have seen you,",
            "now you’re all they can see."
        ],
        audioSrc: "https://res.cloudinary.com/dyjjbp1nu/video/upload/v1771667514/Akhan_WEB_z7z9sh.mp4"
    },
    {
        title: "Together",
        artist: "Together by Nirvair Pannu",
        originalLang: "Punjabi",
        variant: 'caramel',
        imageSrc: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=1000&auto=format&fit=crop", // Warm, romantic placeholder image
        originalLyrics: [
            "tere naal rahaan",
            "har haal rahaan",
            "tainu pyaar kahaan",
            "tainu yaar kahaan",
            "tu hi aa jo main soch riha",
            "meri ho jaavein",
            "ki eh ho sakda",
            "",
            "O ikk tu hovein ikk main hovaan",
            "mainu naal rakhe mera ji karda"
        ],
        translatedLyrics: [
            "I want to stay with you,",
            "in every situation, no matter what.",
            "I want to call you my love,",
            "I want to call you my best friend.",
            "You’re the only one I think about —",
            "will you become mine?",
            "Could that ever happen?",
            "",
            "If it were just you and me,",
            "I truly wish to keep you by my side."
        ],
        audioSrc: "https://res.cloudinary.com/dyjjbp1nu/video/upload/v1771667989/Together_Web_qweubp.mp4"
    },
    {
        title: "Oye Hoye",
        artist: "Oye Hoye by Nirvair Pannu",
        originalLang: "Punjabi",
        variant: 'mocha',
        originalLyrics: [
            "ਸ ਤੋਂ ਬਾਅਦ 'ਚ ਕੁਝ ਨੀ ਹੁੰਦਾ, ਤੂੰ ਤੇ ਜਮਾ ਅਖੀਰ ਜਹੀਏ।",
            "ਸ਼ਿਵ ਤੋਂ ਬਣੀ ਨੀ ਜਿਹੜੀ ਤੂੰ, ਤਾਂ ਉਹ ਤਸਵੀਰ ਜਹੀਏ।",
            "AYAZ ਦੇ ਰੋਜ਼ ਖਿਆਲਾਂ ਵਿੱਚ, ਤੂੰ ਭਾਵੇਂ ਬੋਲੀ, ਓਏ ਹੋਏ ਹੋਏ।",
            "ਓਏ ਬੰਦ ਅੱਖਾਂ ਨੇ ਮੈਂ ਕਿ ਪਛਾਣੀ, ਜਦ ਅੱਖ ਖੋਲੀ, ਓਏ ਹੋਏ ਹੋਏ।",
            "ਮੈਂ ਵੱਖੜੇ 'ਤੇ ਫਿਦਾ ਹੀ ਸੀ ਬਈ, ਜਦ ਉਹ ਬੋਲੀ, ਓਏ ਹੋਏ ਹੋਏ।"
        ],
        translatedLyrics: [
            "After you, there is nothing else — you feel like the very end.",
            "If you weren’t created by Shiva Himself, then you must be a divine masterpiece.",
            "In Ayaz’s thoughts every single day — and when you speak, OYE HOYE.",
            "With my eyes closed, how could I recognize it? But when I opened them — OYE HOYE.",
            "I was already in love with her uniqueness, and when she spoke — OYE HOYE."
        ],
        audioSrc: "https://res.cloudinary.com/dyjjbp1nu/video/upload/v1771669135/Oye_hoye_WEB_nyj7ji.mp4"
    }
];
