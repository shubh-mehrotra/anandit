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
      image: "/images/anandit/couple/bride.jpeg"
    },
    groom: {
      fullName: "Ankit Bajaj",
      firstName: "Ankit",
      nickname: "Akku",
      bio: "Meet Ankit – the guy who can make anyone laugh with his humour and charm! A perfect combination of good looks, a kind heart and a great sense of humour. He’s hardworking, ambitious and someone who believes in giving his best in everything he does. Loving, loyal and always ready to lend a helping hand, he is the kind of person everyone feels lucky to have around. Deeply connected to his family, he values relationships and makes sure his loved ones always feel cared for. Handsome on the outside, even more beautiful at heart – that’s Ankit for you! ",
      image: "/images/anandit/couple/groom.jpeg"
    },
    // Image object-fit: 'cover' (default, crops to fill) or 'contain' (fits entire image)
    // imageObjectFit: "cover" // Optional: defaults to 'cover' if not specified
  },

  // Hashtag & Folder
  hashtag: "#ANANDIT",
  hashtagFolder: "anandit", // Folder name for images

  // Event Dates
  dates: {
    engagement: {
      date: "2027-02-24",
      displayDate: "24th February 2027",
      hasHappened: true
    },
    wedding: {
      date: "2027-02-25",
      displayDate: "Wednesday, February 25, 2027",
      shortDate: "25.02.2027",
      time: "20:00:00",
      displayTime: "Dinner & Celebration",
      calendarMonth: "FEB",
      calendarDay: "25"
    }
  },

  // Venue Details
  venue: {
    name: "The Weddings Dot",
    address: "Greater Noida",
    state: "Uttar Pradesh",
    country: "India",
    fullAddress: "The Weddings Dot, Greater Noida",
    mapsUrl: "https://maps.app.goo.gl/tfCRA9PCpogiokg68"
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
      date: "2016",
      description: "It all began with a simple coffee date at CCD! ☕❤️ Two people, a table full of conversations, endless laughter and a little spilling of secrets. What was supposed to be just a casual meet slowly turned into something special. Between sips of coffee, sharing stories, teasing each other and discovering little things about one another, they found a connection that felt effortless. Neither knew that this little coffee date would become such a precious memory in their love story. From strangers discovering each other’s secrets to two hearts choosing each other, their first coffee became the beginning of forever! ✨",
      image: "/images/anandit/timeline/1.jpg",
      emoji: "🙏"
    },
    {
      id: 2,
      title: "Our Roka Ceremony",
      date: "12 December 2026",
      description: "On 12th December, surrounded by our closest family and relatives, our roka ceremony unfolded in an atmosphere of love and blessings. With heartfelt rituals, smiling faces, and gentle laughter, two families came together as one. In that moment, promises were sealed, hearts felt lighter, and our journey toward forever took a beautiful, meaningful step forward—wrapped in warmth, tradition, and togetherness.",
      image: "/images/anandit/timeline/2.jpg",
      emoji: "💍"
    },
    {
      id: 3,
      title: "12:12 – Written by the Universe",
      date: "2026",
      description: `12.12 at 12:12 – perhaps just a coincidence, or maybe a little sign from the universe! ✨

        The number 12:12 is believed to symbolise new beginnings, harmony and alignment. And what could be more beautiful than beginning a new journey together on a date and time that carries such a lovely meaning?

        Two individuals, two families and two lives coming together to create one beautiful forever.

        Maybe the universe chose this little moment to make their beginning even more special.

        A perfect 12:12 moment for a lifetime of togetherness! ❤️`,
      image: "/images/anandit/timeline/3.jpg",
      emoji: "✨"
    },
    {
      id: 4,
      title: "Discovering Similarities",
      date: "2026",
      description: `What makes them even more special is how much they have in common! ❤️

        They both went to the same school, share the same values and believe in staying loyal to the people they love. Both have beautiful smiles, honest hearts and a genuine nature. And when it comes to food, well, they are equally big-time foodies! 😂

        Two people with similar hearts, shared values and a love for life’s little joys. Maybe that’s what makes their bond so effortless – they’re not just in love, they’re also best friends who understand each other in so many ways. ❤️`,
      image: "/images/anandit/timeline/4.jpg",
      emoji: "🦎"
    },
    {
      id: 5,
      title: "The Perfect Moment",
      date: "2026",
      description: "In a place that held beauty and meaning, [GROOM_FIRSTNAME] carefully planned the most important moment of his life. With a heart full of love and nervous excitement, he chose this special spot to ask [BRIDE_FIRSTNAME] to be his forever. The setting was perfect, the moment was magical, and her 'Yes' made everything complete. This is where their forever truly began.",
      image: "/images/anandit/timeline/5.jpg",
      emoji: "💐"
    },
    {
      id: 6,
      title: "Forever Begins",
      date: "2026",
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
