import type { SiteContent } from "./types";

/**
 * Seed content for the website. Once an admin saves changes from the
 * dashboard, the saved copy in storage/content.json is used instead.
 */
export const defaultContent: SiteContent = {
  general: {
    name: "Kanyinya Technical Secondary School",
    shortName: "Kanyinya TSS",
    tagline: "Success is our priority",
    motto: "Technical Aptitude",
    schoolType: "Technical Secondary School (TSS)",
    ownership: "Public – Nyarugenge District & Anglican Church of Rwanda (Shyogwe Diocese)",
    gender: "Mixed (boys and girls)",
    established: "2018",
    logo: "/images/kanyinya-tss-logo.jpeg",
  },
  contact: {
    phone: "0783 072 571",
    altPhone: "0788 232 443",
    email: "kanyinyatvet@gmail.com",
    address: "From Nyabugogo – Giti Kinyonyi, opposite GS Kanyinya",
    province: "Kigali City",
    district: "Nyarugenge",
    sector: "Kanyinya",
    cellVillage: "Taba Cell, Nyarusange Village",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=-1.900309,29.994689",
    latitude: "-1.900309",
    longitude: "29.994689",
    workingHours: [
      { day: "Monday – Friday", hours: "8:00 – 17:00" },
      { day: "Saturday", hours: "Closed" },
      { day: "Sunday", hours: "Closed" },
    ],
    contactPeople: [
      {
        name: "HABANABASHAKA Simon",
        position: "Headteacher (Admissions)",
        phone: "0783 072 571",
        email: "",
      },
      {
        name: "NDABERETSE Jean Baptiste",
        position: "Deputy Headteacher in charge of Studies",
        phone: "0788 232 443",
        email: "",
      },
    ],
  },
  social: {
    facebook: "",
    instagram: "",
    x: "",
    youtube: "",
    linkedin: "",
    tiktok: "",
    whatsapp: "",
  },
  home: {
    announcement: {
      enabled: true,
      text: "Admissions are open for Level 3 in Building Construction, Fashion Design and Automobile Technology.",
      link: "/admissions",
    },
    heroEyebrow: "TVET School · Kanyinya, Kigali",
    heroTitle: "Skills that build Rwanda's future.",
    heroSubtitle:
      "Kanyinya TSS trains young people in Building Construction, Fashion Design and Automobile Technology through hands-on, competency-based learning that leads to real jobs and businesses.",
    heroImage: "/images/ict-lab-students.jpg",
    stats: [
      { value: "3", label: "Technical trades" },
      { value: "L3–L5", label: "TVET levels offered" },
      { value: "2018", label: "Doors opened" },
      { value: "Boarding", label: "Mixed boarding school" },
    ],
    highlights: [
      {
        title: "Hands-on workshops",
        description:
          "Students spend real time in construction, garment and automotive workshops — not just in classrooms.",
      },
      {
        title: "Smart & blended learning",
        description: "An ICT lab and Smart Learning Laboratory support digital, blended learning across every trade.",
      },
      {
        title: "Work-ready graduates",
        description:
          "Competency-based training that prepares graduates for employment, entrepreneurship and cooperatives.",
      },
      {
        title: "Values & discipline",
        description: "A Christ-centred community that builds self-reliance, accountability and professionalism.",
      },
    ],
    partners: [
      "MINICT",
      "Rwanda TVET Board (RTB)",
      "Rwanda Basic Education Board (REB)",
      "NESA",
      "Mastercard Foundation – Leaders in Teaching",
      "KOICA – World Friends Korea",
    ],
    ctaTitle: "Ready to start your technical career?",
    ctaText: "Visit the school or call the administration to learn about admissions, programs and short courses.",
  },
  about: {
    intro:
      "Kanyinya Technical Secondary School (Kanyinya TSS) is a Technical and Vocational Education and Training (TVET) institution located in Kanyinya Sector, Nyarugenge District, Kigali, Rwanda.\n\nThe school provides quality technical education and practical skills in three main trades: Building Construction, Fashion Design, and Automobile Technology. Our mission is to equip students with professional skills, knowledge, creativity and discipline to become competent workers, entrepreneurs and responsible citizens who contribute to Rwanda's development.\n\nWe are committed to excellence, innovation and practical learning.",
    image: "/images/ict-lab-training.jpeg",
    history:
      "Kanyinya TSS (KTSS) is a public technical school under the management of Nyarugenge District and the Anglican Church of Rwanda (Shyogwe Diocese). It is located in Nyarusange Village, Taba Cell, Kanyinya Sector, Nyarugenge District, Kigali City.\n\nThe school started in September 2018 with a three-month short course in Tailoring, and officially opened its doors on 19 October 2018. In January 2019, Nyarugenge District and Shyogwe Diocese, as owners, decided to expand the school by upgrading it to a Technical Secondary School offering Level 3 in Automobile Technology, Building Construction and Fashion Design.",
    timeline: [
      {
        year: "Sept 2018",
        title: "First short course",
        description: "Training began with a three-month Tailoring short course.",
      },
      {
        year: "Oct 2018",
        title: "Doors officially open",
        description: "Kanyinya TSS officially opened on 19 October 2018.",
      },
      {
        year: "Jan 2019",
        title: "Upgraded to TSS",
        description: "Level 3 launched in Automobile Technology, Building Construction and Fashion Design.",
      },
      {
        year: "Today",
        title: "Levels 3 to 5",
        description: "The school now offers Levels 3, 4 and 5 across all three trades, plus short courses.",
      },
    ],
    different:
      "Kanyinya Technical Secondary School stands out through its strong focus on practical, hands-on technical education that prepares students for the real world of work. We combine theoretical knowledge with practical training in Building Construction, Fashion Design, and Automobile Technology. Our school promotes discipline, creativity, innovation, teamwork, and professional skills. We are committed to developing competent graduates who can create employment opportunities, become entrepreneurs, and contribute to Rwanda's development.",
    objectives: [
      "Train people in different technical and vocational trades.",
      "Assist trainees in creating cooperatives or self-help groups.",
      "Introduce trainees to financing agencies for savings and credit that lead to income generation.",
      "Provide trainees with social, values and ethics empowerment services.",
    ],
    mission:
      "Providing and upgrading vocational and technical skills in order to provide competent graduates on the labour market through innovation, creativity and entrepreneurship.",
    vision:
      "Being an excellent Technical Secondary School for holistic transformation in the world, setting a high standard of education. We are committed to creating and sustaining the conditions that enable all Kanyinya TSS trainees to experience an unparalleled education journey that is intellectually, socially and personally transformative.",
    coreValues: [
      {
        title: "Self-Reliance",
        description: "We prepare trainees to stand on their own skills — to find work, or create it.",
      },
      {
        title: "Accountability",
        description: "We take responsibility for our work, our learning and our community.",
      },
      {
        title: "Professionalism",
        description: "We work to industry standards, with discipline, quality and integrity.",
      },
      {
        title: "Christ-Centred",
        description: "Our community is guided by Christian values of love, service and respect.",
      },
    ],
  },
  leadership: {
    headteacher: {
      name: "HABANABASHAKA Simon",
      position: "Headteacher",
      bio: "",
      photo: "",
      message:
        "Dear Parents and beloved students, your role and partnership in learning and welfare is highly appreciated. Together, we are building skilled, disciplined and confident young professionals ready to serve Rwanda and the world.",
    },
    team: [
      {
        name: "NDABERETSE Jean Baptiste",
        position: "Deputy Headteacher in charge of Studies",
        bio: "",
        photo: "",
      },
      {
        name: "TWAGIRAMUNGU Apollinaire",
        position: "Deputy Headteacher in charge of Discipline",
        bio: "",
        photo: "",
      },
      {
        name: "NYIRANGENDO Jeanne",
        position: "Accountant",
        bio: "",
        photo: "",
      },
    ],
  },
  academics: {
    intro:
      "We offer the Certificate of Technical Secondary School in Automobile Technology (AUT), Building Construction (BDC) and Fashion Design (FAD), together with related short courses.",
    levels: ["Level 3", "Level 4", "Level 5"],
    qualification: "Certificate of Technical Secondary School (TVET Levels 3–5)",
    programs: [
      {
        name: "Building Construction",
        code: "BDC",
        icon: "building",
        description:
          "Provides students with practical and theoretical skills in building construction, including construction techniques, building materials, drawing interpretation, masonry and site practices. It prepares learners for careers in the construction industry.",
        departmentDescription:
          "Responsible for providing students with theoretical knowledge and practical skills in building construction, including construction techniques, masonry, technical drawing and building practices.",
        levels: "Level 3 – Level 5",
        careers: ["Mason / builder", "Site assistant", "Construction technician", "Construction entrepreneur"],
        image: "",
      },
      {
        name: "Fashion Design",
        code: "FAD",
        icon: "scissors",
        description:
          "Equips students with creative and practical skills in fashion design, garment construction, pattern making, sewing and clothing production. It prepares learners for careers in the fashion and textile industry.",
        departmentDescription:
          "Focuses on developing students' creativity and practical skills in fashion design, pattern making, sewing, garment construction and clothing production.",
        levels: "Level 3 – Level 5",
        careers: ["Tailor", "Fashion designer", "Pattern maker", "Clothing entrepreneur"],
        image: "",
      },
      {
        name: "Automobile Technology",
        code: "AUT",
        icon: "car",
        description:
          "Provides students with technical knowledge and hands-on skills in vehicle maintenance, automotive systems, engine servicing, diagnosis and repair. It prepares learners for careers in the automotive industry.",
        departmentDescription:
          "Provides students with knowledge and practical skills in vehicle maintenance, automotive systems, engine repair, vehicle diagnosis and workshop practices.",
        levels: "Level 3 – Level 5",
        careers: ["Auto mechanic", "Vehicle diagnostics technician", "Garage technician", "Garage owner"],
        image: "",
      },
    ],
    approach:
      "Kanyinya Technical Secondary School follows a competency-based, student-centred approach and blended learning. We combine theoretical knowledge with practical, hands-on training to ensure that students develop the technical skills, creativity, problem-solving abilities and confidence needed in the workplace. We encourage active participation, teamwork, discipline, innovation and continuous learning.",
    approachPoints: [
      "Competency-based training",
      "Student-centred learning",
      "Blended & digital learning",
      "Practical workshop projects",
    ],
    facilities: [
      {
        title: "Technical workshops",
        description: "Dedicated workshops for Building Construction, Fashion Design and Automobile Technology.",
      },
      {
        title: "ICT computer laboratory",
        description: "Computers and internet access for digital skills and research.",
      },
      {
        title: "Smart Learning Laboratory",
        description: "A smart classroom equipped for blended learning.",
      },
      {
        title: "Well-equipped classrooms",
        description: "Comfortable classrooms for theory and technical drawing.",
      },
      {
        title: "Internet & digital resources",
        description: "Connectivity and digital learning tools that support blended learning.",
      },
      {
        title: "Practical equipment",
        description: "Tools and machines that give students real hands-on experience.",
      },
    ],
    achievements:
      "Kanyinya TSS is committed to academic excellence and practical skills development. Our students are competitive and achieve high scores in national examinations, and they win awards and recognition at the competitions they attend with their technical projects.",
  },
  admissions: {
    overview:
      "To be admitted to Level 3 of any trade offered at Kanyinya TSS, a student must have completed O'Level and obtained the score set by NESA for public / government-aided boarding schools.",
    requirements:
      "Kanyinya Technical Secondary School welcomes students who wish to pursue technical and vocational education. Admission is conducted in accordance with the guidelines and requirements of the Ministry of Education and relevant education authorities. Prospective students are required to meet the entry requirements for their preferred program and submit the necessary documents during the admission period.",
    steps: [
      {
        title: "Choose a program",
        description:
          "Visit the school or contact the administration to learn about available programs, admission requirements and entry qualifications.",
      },
      {
        title: "Check your eligibility",
        description:
          "Make sure you completed O'Level and obtained the NESA score required for public / government-aided boarding schools.",
      },
      {
        title: "Prepare your documents",
        description: "Gather the required documents listed below.",
      },
      {
        title: "Register at the school",
        description: "Come to the school administration office to complete your registration.",
      },
    ],
    documents: ["Previous school report", "Identification document", "Passport photos", "Birth certificate"],
    methods: ["In person at the school"],
    applicationLink: "",
    openDate: "",
    closeDate: "",
    feesInfo:
      "School fees depend on the applicable education policies and official requirements. Please contact the school administration for up-to-date information about fees and other payments.",
    feesDocument: "",
    scholarships:
      "Students and parents are encouraged to contact the school administration for information about available scholarships, government support and other financial assistance.",
  },
  shortCourses: {
    intro:
      "Our short courses give vulnerable youth and graduates of non-TVET programs a fast route to practical, employable skills.",
    courses: [
      {
        name: "Automobile Repair & Maintenance",
        description: "Automobile-related modules delivered in dual mode — both at school and in recognised garages.",
        duration: "6 months / 1 year",
        entryRequirements:
          "6 months: completed P6 with basic numeracy and literacy. 1 year: completed S3 up to graduates, and able to train in English.",
        targetParticipants: "Vulnerable youth, and graduates whose studies were not TVET-related",
        trainingMode: "Full time",
        certificate: "Certificate",
      },
      {
        name: "Masonry",
        description: "Practical masonry and building skills for the construction industry.",
        duration: "6 months / 1 year",
        entryRequirements:
          "6 months: completed P6 with basic numeracy and literacy. 1 year: completed S3 up to graduates, and able to train in English.",
        targetParticipants: "Vulnerable youth, and graduates whose studies were not TVET-related",
        trainingMode: "Full time",
        certificate: "Certificate",
      },
      {
        name: "Tailoring",
        description: "Garment construction, sewing and clothing production skills.",
        duration: "6 months / 1 year",
        entryRequirements:
          "6 months: completed P6 with basic numeracy and literacy. 1 year: completed S3 up to graduates, and able to train in English.",
        targetParticipants: "Vulnerable youth, and graduates whose studies were not TVET-related",
        trainingMode: "Full time",
        certificate: "Certificate",
      },
    ],
    registration: "Registration is done physically at the school.",
    registrationDocuments: ["ID", "School reports", "A2 certificate or Diploma (if any)"],
    contactName: "School administration",
    contactPhone: "0783 072 571",
  },
  schoolLife: {
    intro:
      "Learning at Kanyinya TSS goes beyond the workshop. Clubs, sports, cultural events and community work help students grow in confidence, teamwork and leadership.",
    clubs: [
      {
        title: "Environment Club",
        description:
          "Promotes environmental protection through tree planting, waste management, cleanliness and awareness of environmental conservation.",
        image: "",
      },
      {
        title: "Unity & Resilience Club",
        description: "Promotes unity, peace, patriotism, teamwork, tolerance and resilience among students.",
        image: "",
      },
      {
        title: "Anti-Drug Club",
        description:
          "Raises awareness about the dangers of drug abuse and encourages students to make healthy and responsible choices.",
        image: "",
      },
      {
        title: "Anti-AIDS Club",
        description:
          "Educates students about HIV/AIDS prevention, awareness, healthy lifestyles and responsible behaviour.",
        image: "",
      },
      {
        title: "Traditional & Modern Dance",
        description:
          "Promotes cultural heritage, creativity and talent through traditional and modern dance performances.",
        image: "",
      },
      {
        title: "Eagle Fashion Club",
        description:
          "Develops students' creativity and talents in fashion, modelling, clothing design and presentation while promoting confidence and self-expression.",
        image: "",
      },
    ],
    sports: ["Football", "Volleyball", "Basketball"],
    events: ["Fashion Day", "Open Day", "Sports Day", "Cultural Day", "Parents' Meeting", "Competitions"],
    community:
      "Our students take part in community work and volunteering, giving back to Kanyinya and the wider community.",
    studentAchievements:
      "Our students attend competitions with their technical projects and bring home awards and recognition.",
    facilities: [
      "Workshops",
      "Computer lab",
      "Smart classroom",
      "ICT facilities",
      "Dormitories",
      "Dining hall",
      "Sports facilities",
    ],
    gallery: [
      {
        image: "/images/rover-scouts-project.jpg",
        caption: "Our Rover Scouts crew during their liquid and solid soap-making project",
      },
      {
        image: "/images/ict-lab-students.jpg",
        caption: "Students in the ICT computer laboratory",
      },
      {
        image: "/images/smart-classroom.jpeg",
        caption: "Blended learning in the Smart Classroom",
      },
      {
        image: "/images/ict-lab-training.jpeg",
        caption: "Staff and trainees in the ICT laboratory",
      },
    ],
  },
  news: [
    {
      title: "Parents' meeting brings families and teachers together",
      slug: "parents-meeting",
      date: "2026-11-20",
      category: "Events",
      excerpt:
        "Parents met with school leadership and teachers to discuss student progress, welfare and the year ahead.",
      body: "The school regularly organises parents' meetings to strengthen the partnership between families and the school.\n\nDuring the meeting, school leadership shared updates on academic progress, discipline and welfare, and parents had the opportunity to ask questions and share ideas.",
      image: "",
    },
    {
      title: "Eagle Fashion Club showcases student designs",
      slug: "eagle-fashion-club-showcase",
      date: "2026-10-15",
      category: "Clubs",
      excerpt: "Fashion Design students presented their latest creations during an Eagle Fashion Club show.",
      body: "Members of the Eagle Fashion Club showcased garments designed and made by students in the Fashion Design workshop.\n\nThe show celebrated creativity, confidence and the practical skills our students build every day.",
      image: "",
    },
    {
      title: "Guest leaders visit to inspire students",
      slug: "guest-leaders-visit",
      date: "2026-09-28",
      category: "Visits",
      excerpt:
        "External leaders and professionals engaged students in discussions on careers, values and important topics.",
      body: "Kanyinya TSS regularly welcomes leaders and professionals who engage students in discussions on careers, entrepreneurship, citizenship and other important topics.",
      image: "",
    },
  ],
  faqs: [
    {
      question: "How can I apply to the school?",
      answer:
        "Interested students can visit the school administration to obtain information about the admission process, available programs and application requirements.",
    },
    {
      question: "What are the admission requirements?",
      answer:
        "Applicants must meet the admission requirements set by the Ministry of Education and relevant education authorities. For Level 3, you must have completed O'Level with the NESA score for public / government-aided boarding schools. For specific requirements, please contact the school administration.",
    },
    {
      question: "What programs does the school offer?",
      answer:
        "The school offers three technical programs: Building Construction (Level 3–5), Fashion Design (Level 3–5) and Automobile Technology (Level 3–5), plus short courses in Automobile Repair & Maintenance, Masonry and Tailoring.",
    },
    {
      question: "How much are the school fees?",
      answer:
        "School fees depend on the applicable education policies and official requirements. Please contact the school administration for updated information about fees and other payments.",
    },
    {
      question: "Where is the school located?",
      answer:
        "Kanyinya Technical Secondary School is in Kanyinya Sector, Nyarugenge District, Kigali City, Rwanda — from Nyabugogo towards Giti Kinyonyi, opposite GS Kanyinya.",
    },
    {
      question: "How can I contact the school?",
      answer:
        "Parents, students and visitors can contact the school by phone, by email, or by visiting the school administration office.",
    },
    {
      question: "Does the school provide accommodation?",
      answer: "Yes. Kanyinya TSS is a boarding school and provides accommodation for students.",
    },
    {
      question: "Does the school provide meals?",
      answer:
        "Please contact the school administration for information about meal arrangements and the current boarding package.",
    },
    {
      question: "Are scholarships or financial assistance available?",
      answer:
        "Students and parents are encouraged to contact the school administration for information about available scholarships, government support and other financial assistance.",
    },
    {
      question: "What documents are required during admission?",
      answer:
        "Applicants may be required to provide previous academic records, identification documents, passport-size photographs and other documents requested by the school administration.",
    },
  ],
  alumni: {
    intro:
      "Our graduates work in construction sites, garages and fashion houses across Rwanda — and many have started their own businesses. We are proud of every one of them.",
    joinText:
      "Are you a Kanyinya TSS graduate? Get in touch with the school to join our alumni network, share your story and inspire current students.",
    testimonials: [],
  },
};
