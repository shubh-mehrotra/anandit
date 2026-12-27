// BACKUP CONFIG - Shubham & Rakshita Wedding
// Configuration for #anandit
// To use this config: Copy entire content to weddingConfig.js
// Make sure to add images to /public/images/anandit/ first

const weddingConfig = {
  // Theme Selection - Choose your visual theme!
  // Available: "classic", "royal", "romantic", "modern", "emerald", "sunset", "burgundy"
  theme: "romantic", // Change this to switch themes instantly!

  // Show Theme Switcher Button (set to false before deployment)
  showThemeSwitcher: false, // Set to false to hide the theme button

  // Couple Details
  couple: {
    bride: {
      fullName: "Nandini Verma",
      firstName: "Nandini",
      nickname: "Nandu",
      bio: "Meet Nandini – a little sunshine wrapped in the most beautiful smile! ❤️ She’s bubbly, sweet, full of life and truly a girl’s girl. The kind of person who makes everyone feel special just by being around. Her mesmerising smile can light up a room, but it’s her beautiful heart that makes her even more special. Loyal to the core, genuine in her relationships and always there for her people. She’s got a little messy side too, but that’s just part of her charm! A perfect blend of beauty, kindness, craziness and warmth, Nandini is truly one of a kind. ✨",
      image: "/images/anandit/couple/bride.jpg"
    },
    groom: {
      fullName: "Shubham",
      firstName: "Shubham",
      nickname: "Shu",
      bio: "A soul rooted in faith and spirituality, guided by belief and inner calm. A highly skilled and dedicated software engineer by profession, he balances precision with purpose. A passionate solo traveler and a true foodie at heart, he values honesty, simplicity, and genuine human connections, living life with quiet strength, humility, and warmth ♥️",
      image: "/images/anandit/couple/groom.jpg"
    },
    // Image object-fit: 'cover' (default, crops to fill) or 'contain' (fits entire image)
    // imageObjectFit: "cover" // Optional: defaults to 'cover' if not specified
  },

  // Hashtag & Folder
  hashtag: "#anandit",
  hashtagFolder: "anandit", // Folder name for images

  // Event Dates
  dates: {
    engagement: {
      date: "2025-10-04",
      displayDate: "4th October 2025",
      hasHappened: true
    },
    wedding: {
      date: "2026-02-11",
      displayDate: "Wednesday, February 11, 2026",
      shortDate: "11.02.2026",
      time: "20:00:00",
      displayTime: "Dinner & Celebration",
      calendarMonth: "FEB",
      calendarDay: "11"
    }
  },

  // Venue Details
  venue: {
    name: "The Royal Hall",
    address: "Chevron, Noida",
    state: "Uttar Pradesh",
    country: "India",
    fullAddress: "The Royal Hall, Chevron, Noida",
    mapsUrl: "https://maps.app.goo.gl/t6EMifRzx95FigeW9?g_st=ipc"
  },

  // Website Details
  website: {
    url: "https://anandit.vercel.app/",
    title: (hashtag, bride, groom) => `${hashtag} | ${bride} & ${groom} Wedding`,
    description: (bride, groom, date, venue) =>
      `Join us in celebrating the wedding of ${bride} & ${groom} on ${date} at ${venue}`
  },

  // Hero Section
  hero: {
    subtitle: "Together Forever",
    backgroundImage: "/images/anandit/hero/wedding-hero.jpg"
  },

  // Story Section
  story: {
    quote: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
    quoteAuthor: "Maya Angelou",
    backgroundImage: "/images/anandit/hero/love-story-bg.jpg",
    largeQuote: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day."
  },

  // Timeline/Milestones
  timeline: [
    {
      id: 1,
      title: "Our First Meet",
      date: "2025",
      description: "Our first meeting unfolded quietly, wrapped in faith and calm. We began by seeking blessings at the Hanuman Mandir, followed by sharing warm kachoris that sparked easy smiles. The journey then led us to a Gurudwara, where we bowed our heads in gratitude and shared kada prasad together. In those serene moments, comfort replaced nerves, and a gentle connection found its way into our hearts.",
      image: "/images/anandit/timeline/1.jpg",
      emoji: "🙏"
    },
    {
      id: 2,
      title: "Our Roka Ceremony",
      date: "4th October 2025",
      description: "On 4th October, surrounded by our closest family and relatives, our roka ceremony unfolded in an atmosphere of love and blessings. With heartfelt rituals, smiling faces, and gentle laughter, two families came together as one. In that moment, promises were sealed, hearts felt lighter, and our journey toward forever took a beautiful, meaningful step forward—wrapped in warmth, tradition, and togetherness.",
      image: "/images/anandit/timeline/2.jpg",
      emoji: "💍"
    },
    {
      id: 3,
      title: "11:11 – Written by the Universe",
      date: "2025",
      description: "We've always believed in the magic of 11:11 — a quiet reminder that the universe listens. Every moment, every step, seemed perfectly timed, as if unseen forces were gently guiding us toward each other. What felt like coincidence slowly revealed itself as destiny. In trusting these cosmic signs, we realized our meeting wasn't accidental — it was meant to be, written softly by the universe itself. ✨🤍",
      image: "/images/anandit/timeline/3.jpg",
      emoji: "✨"
    },
    {
      id: 4,
      title: "Discovering Similarities",
      date: "2025",
      description: "He was a solo traveller who found joy in wandering unknown paths, while she feared being alone but loved creating worlds with her imagination. He prayed to Lord Shiva; she found peace in the hymns of the Gurudwara. Both were jolly, family-loving souls who believed in 11:11 wishes—and yes, both screamed at the sight of a lizard!",
      image: "/images/anandit/timeline/4.jpg",
      emoji: "🦎"
    },
    {
      id: 5,
      title: "The Perfect Moment",
      date: "2025",
      description: "In a place that held beauty and meaning, [GROOM_FIRSTNAME] carefully planned the most important moment of his life. With a heart full of love and nervous excitement, he chose this special spot to ask [BRIDE_FIRSTNAME] to be his forever. The setting was perfect, the moment was magical, and her 'Yes' made everything complete. This is where their forever truly began.",
      image: "/images/anandit/timeline/5.jpg",
      emoji: "💐"
    },
    {
      id: 6,
      title: "Forever Begins",
      date: "2025",
      description: "What began as an arranged meeting slowly unfolded into a connection filled with faith, comfort, and quiet understanding. Guided by blessings, families, and perfectly timed moments, we chose each other with open hearts. In trusting the journey and the universe's plan, we found something real and lasting. Not just a beginning, but a promise—our forever starts here, rooted in love, respect, and togetherness.",
      image: "/images/anandit/timeline/6.jpg",
      emoji: "💍"
    }
  ],

  // Photo Gallery
  gallery: [
    { url: "/images/anandit/gallery/1.jpg", caption: "Our Moments" },
    { url: "/images/anandit/gallery/2.jpg", caption: "Together" },
    { url: "/images/anandit/gallery/3.jpg", caption: "Memories" },
    { url: "/images/anandit/gallery/4.jpg", caption: "Happiness" },
    { url: "/images/anandit/gallery/5.jpg", caption: "Love" },
    { url: "/images/anandit/gallery/6.jpg", caption: "Forever" },
    { url: "/images/anandit/gallery/7.jpg", caption: "Us" }
  ],

  // Invitation
  invitation: {
    videoUrl: "/videos/anandit/invitation.mp4",
    thumbnailImage: "/images/anandit/gallery/6.jpg",
  },

  // Social Media Preview Image
  socialPreview: {
    image: "/images/anandit/gallery/3.jpg",
    width: "1200",
    height: "630"
  }
};

// Helper function to replace placeholders in timeline descriptions
export const processTimeline = (timeline, bride, groom) => {
  return timeline.map(milestone => ({
    ...milestone,
    description: milestone.description
      .replace(/\[BRIDE_FIRSTNAME\]/g, bride)
      .replace(/\[GROOM_FIRSTNAME\]/g, groom)
  }));
};

// Helper to get full wedding date-time for countdown
export const getWeddingDateTime = () => {
  const { date, time } = weddingConfig.dates.wedding;
  return new Date(`${date}T${time}`).getTime();
};

// Helper to format couple names
export const getCoupleNames = () => {
  const { bride, groom } = weddingConfig.couple;
  return {
    full: `${groom.firstName} & ${bride.firstName}`,
    reverse: `${bride.firstName} & ${groom.firstName}`,
    groomFull: groom.fullName,
    brideFull: bride.fullName
  };
};

export default weddingConfig;
