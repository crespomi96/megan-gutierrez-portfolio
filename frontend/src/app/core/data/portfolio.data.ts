import {
  AboutContent,
  ClientSpotlight,
  ContactContent,
  HeroContent,
  PortfolioProfile,
  SkillCategory,
} from '../models/portfolio.models';

/**
 * Single source of truth for all copy, client spotlights, skills, and contact
 * metadata across the portfolio. Update content here to reflect changes on
 * every page automatically.
 */

export const PROFILE: PortfolioProfile = {
  name: 'Megan Gutierrez',
  role: 'Creative Marketing & Social Media Specialist',
  tagline: 'Storytelling that helps brands connect with their communities.',
  location: 'Raleigh-Durham Triangle, NC',
  school: 'B.S. in Exercise & Sport Science (in progress)',
  graduationNote: "Completing bachelor's degree in Exercise and Sport Science",
  email: 'mvannessag2025@gmail.com',
  brandColors: {
    cream: '#F8F5EE',
    burgundy: '#641F32',
    dustyBlue: '#B8CCD9',
    powderBlue: '#B8CCD9',
    warmTan: '#C4AC86',
    warmGold: '#C4AC86',
    deepMaroon: '#581F2D',
    oliveInk: '#4A5240',
    primaPink: '#F70D8A',
    primaSoftPink: '#FFE3F2',
    goddardIndigo: '#0D0073',
    allBreedCrimson: '#C83232',
    theaterDark: '#141218',
    theaterSurface: '#1E1B24',
  },
};

export const HERO_CONTENT: HeroContent = {
  eyebrow: 'Creative Marketing & Social Media',
  headline: 'Story-driven social media for brands that value community.',
  subheadline:
    'Helping hospitality, education, and pet care brands grow through engaging short-form reels, intentional visuals, and authentic local connection.',
  primaryCtaLabel: 'Work With Me',
  primaryCtaRoute: '/contact',
  secondaryCtaLabel: 'Explore Client Work',
  secondaryCtaRoute: '/work/prima-cafe',
  targetIndustries: ['Hospitality', 'Education', 'Pet Care'],
  proofHighlights: [
    {
      value: '1.3 Million',
      label: 'Views',
      context: 'The Goddard School',
    },
    {
      value: '210.6K',
      label: 'Likes',
      context: 'The Goddard School',
    },
    {
      value: '3',
      label: 'Featured Brand Partnerships',
      context: 'Hospitality, Education & Pet Care',
    },
  ],
};

export const ABOUT_CONTENT: AboutContent = {
  heading: 'About Megan',
  portraitPath: '/media/portraits/megan-headshot.jpg',
  portraitAlt: 'Portrait of Megan Gutierrez, Creative Marketing & Social Media Specialist',
  paragraphs: [
    "I'm a creative marketing professional with experience in social media management, content creation, and community engagement. My journey started in the fitness industry and has since grown to include hospitality, education, and pet care.",
    "Based in the Raleigh-Durham Triangle area, I'm completing my bachelor's degree in Exercise and Sport Science with one semester left until graduation. I've also recently started my own freelance business, where I'm excited to continue growing, collaborating with new brands, and bringing creative ideas to life.",
    "What I love most about this work is the storytelling behind it, whether that's capturing events, highlighting businesses, or creating engaging content that helps brands connect with their communities.",
  ],
  industries: ['Fitness', 'Hospitality', 'Education', 'Pet Care'],
  ctaLabel: 'Work With Me',
  ctaRoute: '/contact',
};

export const CLIENT_SPOTLIGHTS: ClientSpotlight[] = [
  {
    slug: 'prima-cafe',
    name: 'Prima Cafe',
    shortName: 'Prima Cafe',
    category: 'Hospitality & Local Cafe',
    accentColor: '#F70D8A',
    role: 'Social Media Marketing & Content Creation',
    summary:
      'Event reels, seasonal campaigns, and promotional graphics designed to build local buzz and strengthen cafe community ties.',
    narrative:
      'At Prima Cafe, I led social media marketing, content creation, and community engagement initiatives to grow brand awareness and strengthen customer connections. I managed social media platforms, developed promotional campaigns, created engaging content, and coordinated local events and business partnerships to increase visibility and drive customer engagement.',
    metrics: [],
    reels: [
      {
        id: 'prima-event-coffee',
        title: 'POV: you ordered Prima Cafe for your event',
        caption: 'Bottled lattes and matcha event spread',
        description:
          'Short-form event showcase featuring bottled lattes and matcha ready for guests.',
        mediaPath: '/media/prima-cafe/reel-event-coffee.mp4',
        posterPath: '/media/prima-cafe/poster-event-coffee.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Event Reel',
      },
      {
        id: 'prima-holiday-espresso',
        title: 'TIS THE SEASON 🎄',
        caption: 'ESPRESSO holiday lights and poster promo',
        description: 'Seasonal holiday reel pairing glowing lights with the espresso poster promo.',
        mediaPath: '/media/prima-cafe/reel-holiday-espresso.mp4',
        posterPath: '/media/prima-cafe/poster-holiday-espresso.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Seasonal Promo',
      },
      {
        id: 'prima-spring-blossom',
        title: 'Spring days call for coffee you can take anywhere. 🌸',
        caption: 'Bottled latte in cherry blossom tree',
        description:
          'Lifestyle spring reel capturing a bottled latte nestled in blooming cherry blossoms.',
        mediaPath: '/media/prima-cafe/reel-spring-blossom.mp4',
        posterPath: '/media/prima-cafe/poster-spring-blossom.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Lifestyle Reel',
      },
    ],
    graphics: [
      {
        id: 'prima-bottled-lattes',
        title: 'BOTTLED LATTES',
        subtitle: 'Coffee Subscription Graphic',
        description: 'Promotional static graphic spotlighting bottled latte subscriptions.',
        mediaPath: '/media/prima-cafe/graphic-bottled-lattes.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'prima-blueberry-scones',
        title: 'Blueberry Scones',
        subtitle: 'Pastry Promo',
        description: 'Bright bakery promo highlighting fresh blueberry scones for cafe guests.',
        mediaPath: '/media/prima-cafe/graphic-blueberry-scones.png',
        aspectRatio: '4:5',
      },
    ],
    deliverables: [
      'Social Media Management',
      'Short-Form Video Reels',
      'Promotional Graphics',
      'Event Coordination',
      'Local Business Partnerships',
    ],
  },
  {
    slug: 'goddard-school',
    name: 'The Goddard School',
    shortName: 'Goddard',
    category: 'Early Childhood Education',
    accentColor: '#0D0073',
    role: 'Social Media Marketing & Community Engagement',
    summary:
      'High-reach vertical reels and school storytelling that earned 1.3 Million views and 210.6K likes while connecting local families.',
    narrative:
      'At The Goddard School, I managed social media marketing, content creation, and community engagement to strengthen brand awareness and connect with local families. I developed promotional campaigns, created engaging social media content, coordinated school events, and built partnerships with local businesses to increase visibility, encourage enrollment, and strengthen community relationships.',
    metrics: [
      { value: '1.3 Million', label: 'Views' },
      { value: '210.6K', label: 'Likes' },
    ],
    reels: [
      {
        id: 'goddard-preschool-fashion',
        title: 'PRESCHOOL FASHION 🔥',
        caption: 'Playful classroom style reel',
        description: 'High-energy vertical reel spotlighting everyday preschool personality.',
        mediaPath: '/media/goddard-school/reel-preschool-fashion.mp4',
        posterPath: '/media/goddard-school/poster-preschool-fashion.jpg',
        socialUrl: '',
        platformLabel: 'Instagram / TikTok',
        aspectRatio: '9:16',
        badge: 'Viral Reel',
      },
      {
        id: 'goddard-plane-flyover',
        title: "can't believe this plane flew so close!",
        caption: 'Outside The Goddard School building',
        description:
          'Candid moment captured outside The Goddard School building as a plane flew overhead.',
        mediaPath: '/media/goddard-school/reel-plane-flyover.mp4',
        posterPath: '/media/goddard-school/poster-plane-flyover.jpg',
        socialUrl: '',
        platformLabel: 'Instagram / TikTok',
        aspectRatio: '9:16',
        badge: 'Community Clip',
      },
      {
        id: 'goddard-anatomy-riddle',
        title:
          'Who am I? I have a head, two arms, two legs. I have a heart that beats. I have bones inside me.',
        caption: 'Classroom anatomy model',
        description:
          'Interactive educational riddle filmed with a hands-on classroom anatomy model.',
        mediaPath: '/media/goddard-school/reel-anatomy-riddle.mp4',
        posterPath: '/media/goddard-school/poster-anatomy-riddle.jpg',
        socialUrl: '',
        platformLabel: 'Instagram / TikTok',
        aspectRatio: '9:16',
        badge: 'Learning Reel',
      },
      {
        id: 'goddard-why-have-this',
        title: 'Why have this...? 📺',
        caption: 'Children in classroom',
        description: 'Engaging classroom reel highlighting screen-free, hands-on learning moments.',
        mediaPath: '/media/goddard-school/reel-why-have-this.mp4',
        posterPath: '/media/goddard-school/poster-why-have-this.jpg',
        socialUrl: '',
        platformLabel: 'Instagram / TikTok',
        aspectRatio: '9:16',
        badge: 'Classroom Story',
      },
      {
        id: 'goddard-classroom-moment',
        title: 'Classroom Moment',
        caption: 'Hand and shoe interaction video',
        description: 'Warm day-in-the-life classroom interaction capturing small everyday moments.',
        mediaPath: '/media/goddard-school/reel-classroom-moment.mp4',
        posterPath: '/media/goddard-school/poster-classroom-moment.jpg',
        socialUrl: '',
        platformLabel: 'Instagram / TikTok',
        aspectRatio: '9:16',
        badge: 'Day in the Life',
      },
    ],
    graphics: [],
    deliverables: [
      'Social Media Management',
      'Viral Short-Form Video',
      'Promotional Campaigns',
      'School Event Coordination',
      'Community Partnerships',
    ],
  },
  {
    slug: 'all-breed-care',
    name: 'All Breed Care',
    shortName: 'All Breed',
    category: 'Pet Care & Local Services',
    accentColor: '#C83232',
    role: 'Social Media Marketing & Community Outreach',
    summary:
      'Local-first reels, playful graphics, and consistent content calendars designed to reach Wake Forest and North Raleigh pet owners.',
    narrative:
      "At All Breed Care, I manage social media marketing, content creation, and community outreach to increase brand awareness and attract new clients. I develop engaging social media campaigns, create promotional materials, manage content calendars, and implement marketing strategies to strengthen the company's online presence and build connections within the local community.",
    metrics: [],
    reels: [
      {
        id: 'allbreed-dog-walking-promo',
        title: 'DOG WALKING & PETSITTING',
        caption: 'Wake Forest, North Raleigh, and surrounding areas!',
        description:
          'Service spotlight reel introducing local dog walking and petsitting coverage.',
        mediaPath: '/media/all-breed-care/reel-dog-walking-promo.mp4',
        posterPath: '/media/all-breed-care/poster-dog-walking-promo.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Service Promo',
      },
      {
        id: 'allbreed-cats-run-house',
        title: 'Your cats run the house. We just follow the rules. 👑',
        caption: 'Playful cat-sitting spotlight',
        description: 'Humorous short-form reel crafted for local cat owners.',
        mediaPath: '/media/all-breed-care/reel-cats-run-the-house.mp4',
        posterPath: '/media/all-breed-care/poster-cats-run-the-house.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Cat Care Reel',
      },
      {
        id: 'allbreed-9am-notification',
        title: '9:00 AM',
        caption: 'ALL BREED CARE: Your dog walker is on the way!',
        description: 'Lock-screen notification mockup reel highlighting dependable walk updates.',
        mediaPath: '/media/all-breed-care/reel-9am-notification.mp4',
        posterPath: '/media/all-breed-care/poster-9am-notification.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Mockup Reel',
      },
      {
        id: 'allbreed-wake-forest-walker',
        title: 'Looking for a dog walker near Wake Forest? 🐾',
        caption: 'Hyper-local discovery reel',
        description: 'Local discovery reel welcoming new dog walking clients around Wake Forest.',
        mediaPath: '/media/all-breed-care/reel-wake-forest-walker.mp4',
        posterPath: '/media/all-breed-care/poster-wake-forest-walker.jpg',
        socialUrl: '',
        platformLabel: 'Instagram',
        aspectRatio: '9:16',
        badge: 'Local Discovery',
      },
    ],
    graphics: [
      {
        id: 'allbreed-scheduled-snack',
        title: 'Waiting patiently, for my next scheduled snack.',
        subtitle: 'Feed Graphic',
        description:
          'Relatable pet-parent graphic highlighting reliable feeding and care routines.',
        mediaPath: '/media/all-breed-care/graphic-scheduled-snack.jpg',
        aspectRatio: '4:5',
      },
      {
        id: 'allbreed-less-scrolling',
        title: 'less scrolling / more throwing',
        subtitle: 'Brand Graphic',
        description: 'Clean typographic graphic encouraging outdoor playtime with pups.',
        mediaPath: '/media/all-breed-care/graphic-less-scrolling.png',
        aspectRatio: '4:5',
      },
    ],
    deliverables: [
      'Social Media Campaigns',
      'Promotional Materials',
      'Content Calendars',
      'Community Outreach',
      'Marketing Strategy',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'content-creation',
    title: 'CONTENT CREATION & DESIGN',
    skills: ['Canva Pro', 'CapCut', 'Adobe Lightroom', 'Photo & Video Editing'],
  },
  {
    id: 'social-media',
    title: 'SOCIAL MEDIA MANAGEMENT',
    skills: [
      'Meta Business Suite',
      'Instagram',
      'Facebook',
      'TikTok',
      'SoCi',
      'Content Scheduling & Analytics',
    ],
  },
  {
    id: 'marketing-communication',
    title: 'MARKETING & COMMUNICATION',
    skills: ['Constant Contact', 'Email Marketing', 'Community Outreach', 'Campaign Development'],
  },
  {
    id: 'organization-planning',
    title: 'ORGANIZATION & PLANNING',
    skills: ['Notion', 'Google Workspace', 'Content Calendars', 'Project Coordination'],
  },
];

export const ADDITIONAL_STRENGTHS: string[] = [
  'Brand Storytelling',
  'Event Coordination',
  'Community Partnerships',
  'Bilingual Communication',
];

export const CONTACT_CONTENT: ContactContent = {
  eyebrow: 'MEGAN GUTIERREZ',
  heading: "LET'S CONNECT",
  subheading:
    'Open to freelance collaborations with hospitality, education, pet care, and lifestyle brands ready to grow through authentic social media storytelling.',
  email: 'mvannessag2025@gmail.com',
  mailtoHref: 'mailto:mvannessag2025@gmail.com?subject=Portfolio%20Inquiry',
  availabilityNote:
    'Currently accepting select freelance social media management and content creation projects.',
  responseNote:
    'Send a note with your brand, timeline, and goals. Replies typically arrive within two business days.',
  collaborationHeading: 'How We Can Work Together',
  collaborationIntro:
    'Reach out by email for monthly social retainers, seasonal campaigns, or local event coverage.',
  collaborationAreas: [
    {
      id: 'reels-video',
      title: 'Short-Form Reels & Video',
      detail:
        'Vertical 9:16 storytelling tailored for local reach, organic views, and brand personality.',
    },
    {
      id: 'social-management',
      title: 'Social Media Management',
      detail:
        'Consistent content calendars, platform scheduling, analytics, and community engagement.',
    },
    {
      id: 'campaigns-events',
      title: 'Campaigns, Events & Graphics',
      detail: 'Promotional visuals, on-site event capture, and neighborhood business partnerships.',
    },
  ],
  serviceAreaLabel: 'Service Area',
  serviceAreaValue: 'Raleigh-Durham Triangle & Wake Forest, NC (plus remote collaborations)',
};
