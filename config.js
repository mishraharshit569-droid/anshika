/**
 * ============================================================
 *  ROMANTIC BIRTHDAY SURPRISE — EASY CUSTOMIZATION FILE
 * ============================================================
 *  Edit ANYTHING in this file to personalize the entire site:
 *  - Her name & hero photo
 *  - Memories photo gallery (Polaroids)
 *  - Special Love Letter
 *  - Reasons Why You Are Special
 *  - Birthday countdown date & celebration message
 *  - Special Moments Timeline
 *  - Final full-screen surprise message
 *  - Background music file (optional)
 *
 *  Tip: Put your own photos inside the `images/` folder and
 *  update the paths below (e.g. "images/our-date.jpg").
 * ============================================================
 */

// Easily editable Polaroid memories array (Section 4)
const memories = [
  {
    image: "images/IMG_20260610_152218000.jpg",
    caption: "Your beautiful smile ❤️",
    date: "Our Special Day",
    note: "Every ordinary afternoon somehow turns into my favorite memory the moment you're beside me.",
    rotation: -3.2
  },
  {
    image: "images/IMG-20251021-WA0008.jpg",
    caption: "A memory I will always cherish 💗",
    date: "Golden Sunset",
    note: "The sky was painted in pink and lavender, yet I still couldn't stop looking at you.",
    rotation: 2.6
  },
  {
    image: "images/IMG_20260618_200728501.jpg",
    caption: "Soft lights, warm tea, and your laugh ✨",
    date: "Under The Fairy Lights",
    note: "Time genuinely feels slower whenever we talk late into the evening like this.",
    rotation: -1.8
  },
  {
    image: "images/Screenshot_20231129_205910_Instagram.jpg",
    caption: "Flowers still can't compete with you 🌸",
    date: "Morning Blooms",
    note: "If I could, I would fill every corner of your world with fresh roses and soft mornings.",
    rotation: 3.4
  },
  {
    image: "images/IMG_20260609_193427186.jpg",
    caption: "Walking through life hand in hand 💞",
    date: "Blossom Walk",
    note: "With you, even the simplest walk becomes a chapter I never want to end.",
    rotation: -2.7
  },
  {
    image: "images/Snapchat-1908987150.jpg",
    caption: "A thousand wishes, every one is you 🌙",
    date: "Forever",
    note: "Looking up at the stars only reminds me how lucky I am that our paths crossed.",
    rotation: 2.1
  }
];

// Easily editable "Reasons Why You Are So Special" array (Section 6)
const specialReasons = [
  {
    icon: "smile",
    tag: "01 · Pure Magic",
    title: "Your Beautiful Smile",
    description: "One genuine smile from you has this effortless power to melt away every heavy thought and brighten my entire day instantly."
  },
  {
    icon: "sparkle",
    tag: "02 · Adorable",
    title: "Your Cute Little Expressions",
    description: "From the way you scrunch your nose when you laugh to your sleepy morning voice, every tiny expression you make steals my heart all over again."
  },
  {
    icon: "sun",
    tag: "03 · My Joy",
    title: "The Happiness You Bring",
    description: "Life became softer, warmer, and infinitely more colorful the day you walked into it. You turn ordinary moments into magic."
  },
  {
    icon: "heart",
    tag: "04 · Golden Soul",
    title: "Your Caring Nature",
    description: "The kindness you pour into the people you love—remembering the smallest details, checking in, showing up—is the rarest gift in the world."
  },
  {
    icon: "crown",
    tag: "05 · Irreplaceable",
    title: "Simply Being YOU",
    description: "No perfection required, no effort needed. Just being unapologetically, wonderfully yourself is already more than enough to be deeply loved."
  },
  {
    icon: "moon",
    tag: "06 · My Safe Place",
    title: "The Peace I Feel With You",
    description: "No matter how loud or chaotic the world gets, talking to you always feels like coming home to quiet comfort and warmth."
  }
];

// Easily editable "Our Special Moments Timeline" array (Section 8)
const timelineMoments = [
  {
    date: "January 2023 · Golden Light",
    title: "Held Close In The Warmest Glow",
    location: "Chapter One",
    description: "Sunlight fell softly across your face as you leaned right into my arms—one quiet hug that felt like home from the very start.",
    icon: "✨",
    image: "images/20230103_155741.jpg"
  },
  {
    date: "June 2026 · Evening Walk",
    title: "Quiet Trees & Side-By-Side Smiles",
    location: "Park Stroll",
    description: "Under the evening trees with nowhere to rush, just walking beside you turned a simple stroll into a memory I'll always treasure.",
    icon: "🌸",
    image: "images/IMG_20260609_193427186.jpg"
  },
  {
    date: "May 2026 · Timeless Grace",
    title: "That Soft Saree & Effortless Glow",
    location: "My Favorite Portrait",
    description: "In your saree and tiny bindi, with the calmest smile—every time I look at this photo, I fall in love with your simplicity all over again.",
    icon: "💗",
    image: "images/IMG-20260503-WA0011.jpg"
  },
  {
    date: "Late-Night Comfort",
    title: "Soft Shadows & Sweetest Closeness",
    location: "Heart to Heart",
    description: "Even in the quiet dim light, your little smile right beside me makes every tired night feel gentle, warm, and completely safe.",
    icon: "🌙",
    image: "images/Snapchat-320980894.jpg"
  },
  {
    date: "Today · January 1",
    title: "Smiling Into Forever With You",
    location: "Happy Birthday",
    description: "Cheek to cheek, happy and close—this is my favorite view in the whole world. Here's to your birthday, your joy, and every chapter still ahead of us.",
    icon: "👑",
    image: "images/Screenshot_20260411-142246.png"
  }
];

// Master configuration object
window.BIRTHDAY_CONFIG = {
  // ---- Section 2: Opening Surprise Screen ----
  opening: {
    greeting: "Hey Beautiful! ❤️",
    teaser: "Someone has created something special just for you...",
    tapHint: "Tap the gift box to open your surprise",
    revealEyebrow: "A Little Birthday Magic",
    revealTitle: "Happy Birthday, My Love! ❤️",
    revealSubtitle: "Every sparkle on this page is just a tiny reflection of how deeply you are cherished.",
    buttonText: "Enter My Surprise"
  },

  // ---- Section 3: Hero Birthday Section ----
  hero: {
    badge: "Made With All My Heart · Just For You",
    title: "Happy Birthday, Princess! 👑",
    subtitle: "Today is all about you, your smile, and the happiness you bring into my life.",
    // Replace with her real photo path (e.g. "images/her-photo.jpg")
    photo: "images/IMG-20260218-WA0010.jpg",
    photoAlt: "A dreamy romantic bouquet for the birthday princess",
    photoCaption: "My Favorite Person in the World",
    wishes: [
      "May your year sparkle with endless laughter & gentle mornings.",
      "May every wish your heart quietly holds bloom into reality.",
      "May you always feel as deeply loved as you make me feel every day.",
      "May this chapter be your softest, happiest, most unforgettable one yet."
    ]
  },

  // ---- Section 4: Our Beautiful Memories ----
  memoriesSection: {
    eyebrow: "Captured In Love",
    title: "Our Beautiful Memories ❤️",
    subtitle: "Little snapshots of warmth, laughter, and the moments my heart keeps replaying. Tap any Polaroid to relive it up close."
  },
  memories,

  // ---- Section 5: A Special Love Letter ----
  loveLetter: {
    eyebrow: "Sealed With Love",
    heading: "A Little Something From My Heart",
    envelopeHint: "Tap the wax seal to open your letter",
    salutation: "My Dearest Love,",
    paragraphs: [
      "Happy Birthday to the girl who somehow makes even the most ordinary days feel like a scene from my favorite dream.",
      "I sat down trying to put into words just how much you mean to me—and honestly, no paragraph will ever be long enough. From the quiet warmth of your laugh to the gentle way you care about everyone around you, you make the world softer just by being in it.",
      "Thank you for every late-night conversation, every tiny inside joke, every moment you showed up, and for being the exact, wonderfully rare person you are. Loving you has been the sweetest, most effortless part of my life.",
      "On your special day, my only wish is that you see yourself the way I see you—luminous, kind, breathtakingly lovely, and deserving of every soft sunrise, every dream fulfilled, and all the happiness this universe has to offer.",
      "No matter how many birthdays pass, I promise to keep cheering for you, holding your hand through every season, and reminding you that you are deeply, endlessly loved."
    ],
    closing: "Always & Forever Yours,",
    signature: "With All My Love ❤️",
    sealInitials: "L"
  },

  // ---- Section 6: Why You Are Special ----
  reasonsSection: {
    eyebrow: "Just A Few Of A Million",
    title: "Reasons Why You Are So Special to Me ❤️",
    subtitle: "If I wrote down every reason I adore you, this page would stretch past the stars. Here are a few my heart loves to remember first."
  },
  specialReasons,

  // ---- Section 7: Birthday Countdown & Celebration ----
  celebration: {
    eyebrow: "Make A Birthday Wish",
    title: "Counting Every Heartbeat To Your Day",
    celebrationTitle: "It's Officially Your Birthday! 🎉",
    // Set her real birthday date & time in ISO format (YYYY-MM-DDTHH:mm:ss+05:30)
    // Tip: Set a past date to automatically start in full Birthday Celebration mode!
    birthdayDate: "2027-01-01T00:00:00+05:30",
    displayDateLabel: "January 1, 2027",
    preSubtitle: "Every ticking second brings us closer to celebrating the most wonderful soul in my life.",
    activeSubtitle: "The countdown is over—let's fill the sky with wishes, confetti, balloons, and endless love!",
    cakeNote: "Tap each glowing candle to blow it out and make a secret wish ✨"
  },

  // ---- Section 8: Special Moments Timeline ----
  timelineSection: {
    eyebrow: "Every Chapter With You",
    title: "Our Special Moments",
    subtitle: "A gentle walk through the moments that brought my heart closer to yours—and the forever still ahead of us."
  },
  timelineMoments,

  // ---- Section 9: One Last Surprise ----
  finalSurprise: {
    buttonLabel: "Click Here For One Last Surprise ❤️",
    hint: "Best opened when you're smiling",
    eyebrow: "One Last Secret, Just For You",
    title: "You Are My Favorite Miracle",
    messageParagraphs: [
      "If I could hand you one gift that lasts forever, it would be the ability to see yourself through my eyes for just a single minute—so you could finally understand how dazzling, irreplaceable, and breathtakingly loved you truly are.",
      "Thank you for existing in this exact lifetime, at this exact moment, where our stories got to collide. Here's to another trip around the sun filled with gentle adventures, late-night laughter, soft roses, and a love that only grows deeper."
    ],
    promise: "“In every lifetime, in every sky, my heart would still search for yours.”",
    closingLine: "Happy Birthday, My Forever Favorite Person. ❤️",
    signature: "— Yours, Always & Always"
  },

  // ---- Section 10: Background Music ----
  // Plays automatically in a continuous loop when entering the site.
  // If a browser blocks unmuted autoplay, playback starts on the very first tap/click/keypress.
  // To use your own MP3 song, put it in e.g. `audio/our-song.mp3` and set `audioSrc: "audio/our-song.mp3"`.
  // Leave `audioSrc: ""` to play the built-in gentle romantic music-box melody!
  music: {
    title: "A Melody For You",
    artist: "Romantic Music Box",
    audioSrc: "audio/melody.mp3",
    autoplay: true
  }
};
