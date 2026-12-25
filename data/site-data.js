/* ============================================================================
   KRPJ PORTFOLIO — SINGLE EDITABLE CONTENT & THEME FILE
   ---------------------------------------------------------------------------
   This is the main file to edit when personal or website details change.
   You do NOT need to edit page HTML, layout CSS, or game logic for normal
   content updates. Keep valid JavaScript syntax and put text inside quotes.

   Quick editing guide:
   1. Change the values in `profile` for name, role, location and contact.
   2. Change the entries in `education`, `skills`, `projects`, `services`,
      `books` and `music` to add, remove or update those cards/lists.
   3. Change `theme` to tune the sci-fi palette and visual intensity.
   4. Change `games` to rename games or update the short game descriptions.
   5. Save this file and refresh the website. No build process is required.

   IMPORTANT: Do not put passwords, private keys, account numbers or other
   confidential information in this public website configuration file.
   ============================================================================ */

/* Personal details displayed throughout the website. */
window.KRPJ_SITE = {
  profile: {
    name: "Pradeep Jha",
    nickname: "Prabhuji",
    brand: "KRPJ",
    headline: "Accounts & Finance Executive | Aspiring Developer",
    role: "Accounts & Finance Executive",
    secondaryRole: "Aspiring Developer",
    location: "Kolkata, West Bengal, India",
    shortLocation: "Kolkata, India",
    email: "krpj.osho@gmail.com",
    linkedin: "https://linkedin.com/in/krpj",
    github: "https://github.com/krpj",
    website: "https://krpj.github.io",
    company: "Hariom Agro Foods Pvt. Ltd.",
    companyRole: "Finance Executive",
    languages: ["Hindi", "English"],
    availability: "Open to meaningful projects",
    footerLine: "Built with curiosity, care & a little code.",
    copyright: "Pradeep Jha",

    /* Keep the date of birth private: it is intentionally not displayed. */
    dateOfBirth: "",
  },

  /* The homepage introduction and short biography. */
  introduction: {
    hero: "I work at the intersection of business, finance and technology — organising information, simplifying processes and building practical digital solutions.",
    aboutLead:
      "I’m Pradeep Jha, an Accounts & Finance Executive with a strong interest in technology, programming and cybersecurity.",
    aboutStory:
      "I’m Pradeep Jha, based in Kolkata, West Bengal. I work as a Finance Executive at Hariom Agro Foods Pvt. Ltd., where my responsibilities include day-to-day accounting work and import-export documentation.",
    aboutBody:
      "My professional experience combines day-to-day financial operations, business documentation and workflow automation. I enjoy finding practical ways to make repetitive work simpler, clearer and more reliable through technology.",
    personalNote:
      "Outside work, I’m an avid reader, a music enthusiast and a lifelong learner who enjoys exploring how things work.",
    contactIntro:
      "For professional conversations, project ideas or a simple hello, feel free to reach out.",
  },

  /* Education records are rendered automatically on the About page. */
  education: [
    {
      year: "2024",
      title: "Diploma in Cybersecurity",
      institution: "Institute of Science and Engineering (ISOEH)",
    },
    {
      year: "2021",
      title: "Bachelor of Commerce (Honours)",
      institution: "Lalit Narayan Mithila University",
    },
  ],

  /* Skill groups: edit labels and descriptions freely. */
  skills: [
    {
      title: "Finance & business",
      items:
        "Accounting · Taxation · Auditing · Documentation · TallyPrime · BusyWin",
    },
    {
      title: "Productivity & automation",
      items:
        "Microsoft Office · Google Workspace · Google Sheets · Workflow automation",
    },
    {
      title: "Technology",
      items: "Linux · C · Python · SQL · Website development · IoT",
    },
    {
      title: "Creative & emerging tools",
      items: "Graphic design · Video editing · AI tools",
    },
    {
      title: "Cybersecurity learning",
      items:
        "Cybersecurity fundamentals · WAF concepts · Networking and web application security topics",
    },
  ],

  /* Work experience and projects. Linux WMS refers to Linux Window Managers,
       not Warehouse Management System, as clarified by the site owner. */
  experience: {
    role: "Finance Executive",
    company: "Hariom Agro Foods Pvt. Ltd.",
    duties: [
      "Managing day-to-day accounting activities.",
      "Created an easy-to-operate Google Sheets system to support business requirements.",
      "Managing import and export documentation and related coordination.",
    ],
  },

  projects: [
    {
      category: "FINANCE / GOOGLE SHEETS",
      title: "Personal Finance Management System",
      description:
        "A ready-to-use personal accounting system built in Google Sheets, featuring a professional dashboard to help organise income, expenses and financial records.",
      tools: "Google Sheets · Formulas · Dashboard design",
      url: "",
    },
    {
      category: "BUSINESS / AUTOMATION",
      title: "50+ Business Spreadsheet Automations",
      description:
        "Created more than 50 Google Sheets automations to support business processes and reduce repetitive manual work at Hariom Agro Foods Pvt. Ltd.",
      tools: "Google Workspace · Sheets · Apps Script / formulas",
      url: "",
    },
    {
      category: "LINUX / OPEN SOURCE",
      title: "Linux Window Manager Customization",
      description:
        "Linux desktop environment and window-manager customization work, shared freely on GitHub. Includes experimenting with Linux desktop workflows, configuration and usability.",
      tools: "Linux · Window managers · Desktop configuration · GitHub",
      url: "https://github.com/krpj",
    },
    {
      category: "IT SUPPORT / SYSTEMS",
      title: "100+ Computer System Setups",
      description:
        "Hands-on experience setting up new computer systems for MSME firms, including installation, configuration and getting systems ready for use.",
      tools: "PC setup · Software installation · Troubleshooting",
      url: "",
    },
  ],

  /* Service cards displayed on the Services page. */
  services: [
    {
      category: "DATA",
      title: "Business data organisation",
      description:
        "Structuring records, cleaning data and creating organised spreadsheet-based information systems.",
    },
    {
      category: "SPREADSHEETS",
      title: "Excel & Google Sheets solutions",
      description:
        "Custom trackers, reports, dashboards and practical spreadsheet tools for day-to-day operations.",
    },
    {
      category: "AUTOMATION",
      title: "Workflow automation",
      description:
        "Identifying repetitive tasks and automating suitable steps using spreadsheet features and scripts.",
    },
    {
      category: "ACCOUNTING",
      title: "Personal finance systems",
      description:
        "Simple spreadsheet-based tools to record, organise and review personal financial activity.",
    },
    {
      category: "COMPUTER SYSTEMS",
      title: "Computer setup & support",
      description:
        "Help with installing, configuring and troubleshooting desktop computer systems and software.",
    },
    {
      category: "LINUX",
      title: "Linux installation & customisation",
      description:
        "Linux setup and desktop configuration assistance, depending on the system and requirement.",
    },
    {
      category: "TUTORING",
      title: "Computer & school tutoring",
      description:
        "One-to-one computer tutoring and academic tutoring in all subjects for students up to Class 10, with lessons adapted to the student's level and learning needs.",
    },
  ],

  /* Favourite books and music can be maintained here without editing HTML. */
  books: [
    {
      title: "Tamas",
      author: "Bhisham Sahni",
      coverClass: "cover-red",
      coverTop: "भीष्म साहनी",
      coverTitle: "TAMAS",
      coverBottom: "उपन्यास",
    },
    {
      title: "Godan",
      author: "Munshi Premchand",
      coverClass: "cover-cream",
      coverTop: "मुंशी प्रेमचंद",
      coverTitle: "गोदान",
      coverBottom: "उपन्यास",
    },
    {
      title: "Gaban",
      author: "Munshi Premchand",
      coverClass: "cover-olive",
      coverTop: "मुंशी प्रेमचंद",
      coverTitle: "गबन",
      coverBottom: "उपन्यास",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      coverClass: "cover-blue",
      coverTop: "JAMES CLEAR",
      coverTitle: "ATOMIC HABITS",
      coverBottom: "AN EASY & PROVEN WAY",
    },
    {
      title: "India After Gandhi",
      author: "Ramachandra Guha",
      coverClass: "cover-sand",
      coverTop: "RAMACHANDRA GUHA",
      coverTitle: "INDIA AFTER GANDHI",
      coverBottom: "THE HISTORY OF THE WORLD'S LARGEST DEMOCRACY",
    },
    {
      title: "The Righteous Mind",
      author: "Jonathan Haidt",
      coverClass: "cover-violet",
      coverTop: "JONATHAN HAIDT",
      coverTitle: "THE RIGHTEOUS MIND",
      coverBottom: "WHY GOOD PEOPLE ARE DIVIDED",
    },
  ],

  music: [
    {
      title: "Indian classical music",
      description: "Tradition, improvisation and attentive listening.",
    },
    {
      title: "Nada Aradhana — Isha",
      description: "A contemplative musical experience.",
    },
    {
      title: "Gregorian chants",
      description: "Atmospheric, meditative vocal music.",
    },
    {
      title: "Qawwali",
      description: "Powerful devotional expression and rhythm.",
    },
  ],

  /* Highlight counters used on the homepage. */
  statistics: [
    {
      value: "50+",
      label: "Google Sheets automations created",
    },
    {
      value: "100+",
      label: "Computer system setups completed",
    },
    {
      value: "4",
      label: "Areas connecting business and technology",
    },
  ],

  /* Game labels and settings. Game mechanics remain in js/games.js. */
  games: {
    ticTacToe: {
      title: "Tic-Tac-Toe",
      player: "You are X",
      opponent: "Computer plays O",
      difficulty: "Unbeatable minimax strategy",
    },
    snake: {
      title: "Snake",
      instruction: "Collect energy nodes. Avoid the walls and your own trail.",
    },
    sudoku: {
      title: "Sudoku",
      instruction:
        "Complete the grid. Select an empty cell, then enter a digit.",
    },
    chess: {
      title: "Chess // Neural Opponent",
      instruction:
        "Play against the computer or switch to local two-player mode.",
    },
    picture: {
      title: "Picture Puzzle // Image Archive",
      instruction:
        "Restore an image by sliding adjacent tiles into the empty slot.",
    },
  },

  /* Overall art direction. Adjust these values to recolour the interface. */
  theme: {
    name: "NEON AFTERDARK // SCI-FI INTERFACE",
    background: "#020609",
    panel: "#07151b",
    panelAlt: "#0b2028",
    text: "#d8faff",
    muted: "#82aab4",
    line: "#174451",
    primary: "#38f8d2",
    secondary: "#ff3cac",
    tertiary: "#a879ff",
    glow: "#38f8d2",
    gridOpacity: "0.22",
    scanlineOpacity: "0.12",
    animationSpeed: "1",

    /* Sound defaults; visitors can override these locally with the audio dock. */
    soundsEnabled: true,
    ambientVolume: 0.12,
    effectsVolume: 0.28,
    animationIntensity: "balanced",
  },
};
