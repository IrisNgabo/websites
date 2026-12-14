export type Stat = { value: string; label: string };
export type Person = {
  name: string;
  position: string;
  bio: string;
  photo: string;
};
export type TitledText = { title: string; description: string };

export type Program = {
  name: string;
  code: string;
  icon: string;
  description: string;
  departmentDescription: string;
  levels: string;
  careers: string[];
  image: string;
};

export type ShortCourse = {
  name: string;
  description: string;
  duration: string;
  entryRequirements: string;
  targetParticipants: string;
  trainingMode: string;
  certificate: string;
};

export type NewsItem = {
  title: string;
  slug: string;
  date: string;
  category: string;
  excerpt: string;
  body: string;
  image: string;
};

export type SiteContent = {
  general: {
    name: string;
    shortName: string;
    tagline: string;
    motto: string;
    schoolType: string;
    ownership: string;
    gender: string;
    established: string;
    logo: string;
  };
  contact: {
    phone: string;
    altPhone: string;
    email: string;
    address: string;
    province: string;
    district: string;
    sector: string;
    cellVillage: string;
    mapsLink: string;
    latitude: string;
    longitude: string;
    workingHours: { day: string; hours: string }[];
    contactPeople: {
      name: string;
      position: string;
      phone: string;
      email: string;
    }[];
  };
  social: {
    facebook: string;
    instagram: string;
    x: string;
    youtube: string;
    linkedin: string;
    tiktok: string;
    whatsapp: string;
  };
  home: {
    announcement: { enabled: boolean; text: string; link: string };
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    stats: Stat[];
    highlights: TitledText[];
    partners: string[];
    ctaTitle: string;
    ctaText: string;
  };
  about: {
    intro: string;
    image: string;
    history: string;
    timeline: { year: string; title: string; description: string }[];
    different: string;
    objectives: string[];
    mission: string;
    vision: string;
    coreValues: TitledText[];
  };
  leadership: {
    headteacher: Person & { message: string };
    team: Person[];
  };
  academics: {
    intro: string;
    levels: string[];
    qualification: string;
    programs: Program[];
    approach: string;
    approachPoints: string[];
    facilities: TitledText[];
    achievements: string;
  };
  admissions: {
    overview: string;
    requirements: string;
    steps: TitledText[];
    documents: string[];
    methods: string[];
    applicationLink: string;
    openDate: string;
    closeDate: string;
    feesInfo: string;
    feesDocument: string;
    scholarships: string;
  };
  shortCourses: {
    intro: string;
    courses: ShortCourse[];
    registration: string;
    registrationDocuments: string[];
    contactName: string;
    contactPhone: string;
  };
  schoolLife: {
    intro: string;
    clubs: (TitledText & { image: string })[];
    sports: string[];
    events: string[];
    community: string;
    studentAchievements: string;
    facilities: string[];
    gallery: { image: string; caption: string }[];
  };
  news: NewsItem[];
  faqs: { question: string; answer: string }[];
  alumni: {
    intro: string;
    joinText: string;
    testimonials: {
      name: string;
      trade: string;
      graduationYear: string;
      quote: string;
      photo: string;
    }[];
  };
};

export type SectionKey = keyof SiteContent;
