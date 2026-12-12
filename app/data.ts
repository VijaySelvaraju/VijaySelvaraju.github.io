export const PROFILE = {
  name: 'Vijay',
  intro: 'Hi, I’m Vijay',
}

export const SECTIONS = [
  { id: 'work', title: 'Work', description: 'Career timeline.' },
  { id: 'education', title: 'Education', description: 'Degrees and schools.' },
] as const

type WorkExperience = {
  company: string
  title?: string
  location?: string
  period?: string
}

type CommunityEntry = {
  name: string
  role: string
  period?: string
  link?: string
}

export type Favorite = {
  title: string
  creator?: string
  link?: string
  feed?: string
  note?: string
}

// Entries appear in the order listed here. List the most recent role first.
export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Danone',
    title: 'Global HRIS – Learning & Safety IT Manager',
    location: 'Greater Paris, France',
    period: '2023 – Present',
  },
  {
    company: 'Red Bull',
    title: 'Global HRIS Specialist',
    location: 'Salzburg, Austria',
    period: '2022 – 2023',
  },
  {
    company: 'Danone',
    title: 'Global HRIS Technical Project Manager (Apprenticeship)',
    location: 'Rueil-Malmaison, France',
    period: '2020 – 2021',
  },
  {
    company: 'Danone',
    title: 'Global Learning & Development Intern',
    location: 'Paris, France',
    period: '2020',
  },
  {
    company: 'Delroit',
    title: 'Co-Founder',
    location: 'Coimbatore, India',
    period: '2018',
  },
  {
    company: 'Karunya University',
    title: 'Institutional Research Trainee @ CTC',
    location: 'Coimbatore, India',
    period: '2017 – 2018',
  },
]
export const EDUCATION = [
  {
    school: 'INSEEC',
    degree: 'MBA in Marketing, Brand Management & Commercial Strategy',
    period: '2020 – 2021',
  },
  {
    school: 'IÉSEG School of Management',
    degree: 'MSc in International Business',
    period: '2019 – 2020',
  },
  {
    school: 'Karunya University',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2014 – 2018',
  },
]

export const COMMUNITY: {
  title: string
  entries: CommunityEntry[]
  collapsed?: boolean
}[] = [
  {
    title: 'Active',
    entries: [
      {
        name: 'Outrun',
        role: 'Runner, occasional pilot, and full-time bargain hunter.',
        period: '2024 – Present',
      },
      {
        name: 'Paris International Badminton Association',
        role: 'Community Operations Lead and Co-Organizer',
        period: '2023 – Present',
      },
    ],
  },
  {
    title: 'Past',
    collapsed: true,
    entries: [
      {
        name: 'Be My Eyes',
        role: 'Sighted Volunteer',
      },
      {
        name: 'Zooniverse',
        role: 'Citizen Scientist',
        period: '2017 – 2018',
      },
    ],
  },
]
export const FAVORITES: {
  books: Favorite[]
  podcasts: Favorite[]
  currentSong: Favorite | null
} = {
  books: [
    {
      title: 'Animal Farm',
      creator: 'George Orwell',
      link: 'https://www.goodreads.com/book/show/8349198',
    },
    {
      title: 'Shoe Dog',
      creator: 'Phil Knight',
      link: 'https://www.goodreads.com/book/show/4030991',
    },
    {
      title: 'And Then There Were None',
      creator: 'Agatha Christie',
      link: 'https://www.goodreads.com/book/show/16299',
    },
  ],
  podcasts: [
    {
      title: 'Cautionary Tales',
      creator: 'Tim Harford',
      link: 'https://www.pushkin.fm/podcasts/cautionary-tales',
      feed: 'https://www.omnycontent.com/d/playlist/e73c998e-6e60-432f-8610-ae210140c5b1/c0ae8c6e-22f0-4e9b-ac1c-ae390037ac53/7f5a4714-6b10-4ccf-a424-ae390037ac70/podcast.rss',
    },
    {
      title: 'The Lazarus Heist',
      creator: 'Jean Lee and Geoff White',
      link: 'https://podcasts.apple.com/us/podcast/the-lazarus-heist-s1-1-hacking-hollywood/id1561990291?i=1000517674531',
      feed: 'https://podcasts.files.bbci.co.uk/w13xtvg9.rss',
    },
    {
      title: 'Persona: The French Deception',
      creator: 'Evan Ratliff',
      link: 'https://podcasts.apple.com/us/podcast/persona-the-french-deception/id1625387454',
      feed: 'https://rss.art19.com/the-french-deception',
    },
    {
      title: 'Hooked',
      creator: 'Josh Dean · Apple TV',
      link: 'https://podcasts.apple.com/us/podcast/hooked/id1592401710',
      feed: 'https://rss.art19.com/hooked',
    },
  ],
  currentSong: null,
}

export const ABOUT = {
  heading: 'Hey, Vijay here! A little more about me.',
  work: 'I’m based in Paris, where I manage the technology behind learning and safety at Danone. Before that, I worked on Core HR Systems at Red Bull’s Global Headquarters in Salzburg, Austria.',
  running:
    'I love running with Outrun, my favorite run club. I’m also its unofficial bargain hunter.',
  interests:
    'I love listening to podcasts and music, and I’m always happy to get back to a good book (Team Kindle for the win). I also enjoy tinkering with open-source software and building small tools to solve my own everyday problems.',
  invitation: 'Running and badminton invitations are welcome.',
  photo: '/images/temporary-landscape.jpg',
  photoDescription: 'A winding road through a misty mountain valley',
  email: 'vijayselvaraju26@gmail.com',
}

export const SOCIAL_LINKS = [
  {
    platform: 'strava',
    label: 'Follow me on Strava',
    url: 'https://www.strava.com/athletes/27920118',
  },
  {
    platform: 'instagram',
    label: 'Follow on Instagram',
    url: 'https://www.instagram.com/vijay_selv/',
  },
  { platform: 'x', label: 'Follow on X', url: 'https://x.com/vijayxsr' },
  {
    platform: 'github',
    label: 'Follow on GitHub',
    url: 'https://github.com/VijaySelvaraju',
  },
  {
    platform: 'linkedin',
    label: 'Connect on LinkedIn',
    url: 'https://www.linkedin.com/in/vijay-selvaraju/',
  },
] as const

export const NAVIGATION = [
  { title: 'About', href: '/' },
  ...SECTIONS.map(({ id, title }) => ({ title, href: `/portfolio/#${id}` })),
  { title: 'Community', href: '/community' },
  { title: 'Favorites', href: '/favorites' },
]
