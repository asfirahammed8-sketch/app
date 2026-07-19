
// --- DYNAMIC DATABASE FROM REACT DATA ---

;

const COURSES = [
  {
    id: '1',
    title: 'Professional Graphics Design',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_8.jpg',
    rating: 4.9,
    reviewCount: '120+',
    duration: '3 Months',
    originalPrice: 15000,
    price: 8500,
    description: 'Master industry-standard design tools like Adobe Photoshop, Illustrator, and InDesign to create stunning vector graphics, brand identities, and commercial layouts.',
    features: ['Verifiable Course Certification', '10+ Live Portfolio Projects', 'Dedicated Marketplace Guidelines', 'Lifetime Group Mentorship Support'],
    syllabus: [
      'Introduction to Graphic Elements & Color Theory',
      'Vector Designing and Illustration using Illustrator',
      'Advanced Photo Manipulation & Retouching in Photoshop',
      'Corporate Brand Identity & Logo Design Case Studies',
      'Print Material Preparation & Digital Ad Formats'
    ]
  },
  {
    id: '2',
    title: 'Full Stack Web Development (MERN)',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_9.jpg',
    rating: 4.8,
    reviewCount: '85+',
    duration: '6 Months',
    originalPrice: 25000,
    price: 15000,
    description: 'Learn to build and deploy high-performance database-driven web applications using MongoDB, Express.js, React.js, and Node.js. Includes end-to-end projects.',
    features: ['Verifiable Course Certification', 'Private Tech Support Channel', 'Job Placement Assistance', 'Fully Documented Capstone App'],
    syllabus: [
      'HTML5, CSS3, & Modern Tailwind Frameworks',
      'JavaScript (ES6+) Syntax & DOM Architecture',
      'Building Interactive User Interfaces in React.js',
      'Backend Programming with Node.js & Express.js',
      'NoSQL Database Integration via MongoDB'
    ]
  },
  {
    id: '3',
    title: 'Advanced Digital Marketing',
    category: 'Digital Marketing',
    label: 'MARKETING',
    image: 'assets/images/asset_10.jpg',
    rating: 4.9,
    reviewCount: '200+',
    duration: '4 Months',
    originalPrice: 12000,
    price: 6500,
    description: 'Accelerate businesses with data-driven and high-converting advertising. Master SEO, Facebook ads, Google Analytics, search console, and social media platforms.',
    features: ['Verifiable Course Certification', 'Hands-on Ads Budget Spend', 'Fiverr & Upwork Freelance Sprints', 'Analytics Certificate Support'],
    syllabus: [
      'Search Engine Optimization (SEO) & Audits',
      'Social Media Marketing (SMM) Strategy',
      'Advanced Facebook, Instagram & LinkedIn Paid Ads',
      'Google PPC Campaigns & Search Console Insights',
      'Email Marketing Automation & Funnels'
    ]
  },
  {
    id: '4',
    title: 'UI/UX Design Mastery',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_8.jpg',
    rating: 4.8,
    reviewCount: '150+',
    duration: '4 Months',
    originalPrice: 18000,
    price: 10000,
    description: 'Design highly intuitive user experiences and gorgeous interfaces. Master wireframing, high-fidelity UI layout in Figma, prototyping, and usability validation.',
    features: ['Verifiable Course Certification', 'Premium Figma Component Kit', 'Two Complete Case Studies', 'Mock Client Design Briefs'],
    syllabus: [
      'User Research, Personas, & Empathy Mapping',
      'Information Architecture & Wireframing Flows',
      'Visual Design Guidelines (Grids, Colors, Typography)',
      'High-Fidelity Interactive Prototyping & Microinteractions',
      'Usability Testing, Iteration, & Dev Handoff'
    ]
  },
  {
    id: '5',
    title: 'Python & Django Backend',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_9.jpg',
    rating: 4.7,
    reviewCount: '95+',
    duration: '5 Months',
    originalPrice: 20000,
    price: 12000,
    description: 'Build robust, fast, and secure API servers. Learn Django ORM, authentication systems, database administration, and Python OOP patterns.',
    features: ['Verifiable Course Certification', 'Relational DB Design Principles', 'REST API Architecture Projects', 'Live Cloud Deployment on AWS'],
    syllabus: [
      'Python Programming Fundamentals & OOP',
      'Database Schema Planning with PostgreSQL',
      'Django Web Framework Fundamentals & MTV Architecture',
      'Building JSON APIs with Django REST Framework',
      'Server Security, Middleware, & Deployment'
    ]
  },
  {
    id: '6',
    title: 'Motion Graphics & VFX',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_10.jpg',
    rating: 4.9,
    reviewCount: '110+',
    duration: '4 Months',
    originalPrice: 22000,
    price: 14000,
    description: 'Animate narrative visual content. Master After Effects, Premiere Pro, motion tracking, logo resolves, sound design, and compositing.',
    features: ['Verifiable Course Certification', 'High-quality Asset Vault Access', 'Audio Sync & Mixing Guidelines', 'Professional Video Showreel'],
    syllabus: [
      'Video Editing Principles in Premiere Pro',
      'Motion Design Theory, Timing & Interpolation',
      'VFX Compositing, Keying & Masking',
      '3D Layer Interactions & Camera Operations',
      'Dynamic Typography & Promotional Ad Crafting'
    ]
  },

  // ── Additional Graphic Design ──────────────────────────────────────────
  {
    id: '7',
    title: 'Brand Identity & Logo Design',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_11.jpg',
    rating: 4.8,
    reviewCount: '130+',
    duration: '3 Months',
    originalPrice: 14000,
    price: 7500,
    description: 'Create powerful brand identities from scratch. Learn logo construction grids, typography pairing, brand guidelines, and visual storytelling for businesses.',
    features: ['Verifiable Course Certification', '5 Real Client Brand Projects', 'Brand Guide Template Kit', 'Mentor Portfolio Review'],
    syllabus: [
      'Logo Design Principles & Construction Grids',
      'Typography Selection & Pairing Systems',
      'Color Psychology & Palette Creation',
      'Brand Guidelines Document Production',
      'Mockup Presentation & Client Delivery'
    ]
  },
  {
    id: '8',
    title: 'Print & Publication Design',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_12.jpg',
    rating: 4.7,
    reviewCount: '75+',
    duration: '2 Months',
    originalPrice: 10000,
    price: 5500,
    description: 'Master InDesign and Illustrator for print: brochures, magazines, packaging, posters, and editorial layouts that meet press-ready standards.',
    features: ['Verifiable Course Certification', 'Press-Ready File Preparation', 'Editorial Layout Projects', 'Packaging Design Module'],
    syllabus: [
      'InDesign Layout Fundamentals & Master Pages',
      'Grid Systems & Editorial Typography',
      'Brochure, Flyer & Poster Design',
      'Packaging Dielines & 3D Mockups',
      'CMYK Color & Print Preflight Checks'
    ]
  },
  {
    id: '9',
    title: 'Social Media Content Design',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_13.jpg',
    rating: 4.8,
    reviewCount: '180+',
    duration: '2 Months',
    originalPrice: 9000,
    price: 4500,
    description: 'Design scroll-stopping social media content for Facebook, Instagram, LinkedIn and YouTube. Master templates, reels covers, carousels and ad creatives.',
    features: ['Verifiable Course Certification', '100+ Ready-to-Use Templates', 'Platform Size Guide', 'Canva & Photoshop Workflow'],
    syllabus: [
      'Platform-Specific Design Dimensions & Rules',
      'Feed Post, Story & Carousel Layout Design',
      'Reel Thumbnail & YouTube Banner Production',
      'Ad Creative Design for Paid Campaigns',
      'Building a Consistent Visual Brand Voice'
    ]
  },
  {
    id: '10',
    title: '3D Modeling & Product Visualization',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'assets/images/asset_14.jpg',
    rating: 4.9,
    reviewCount: '60+',
    duration: '5 Months',
    originalPrice: 28000,
    price: 16000,
    description: 'Learn Blender and Cinema 4D to create photorealistic 3D product renders, architectural visualizations, and animated brand assets for high-value clients.',
    features: ['Verifiable Course Certification', 'Blender & C4D Licences Included', 'Product Render Portfolio', 'Animation Showreel Project'],
    syllabus: [
      'Blender Interface & 3D Modeling Basics',
      'Materials, Textures & HDRI Lighting',
      'Product Rendering & Post-Processing',
      'Cinema 4D Motion Graphics Integration',
      'Client Delivery & Final Render Pipelines'
    ]
  },

  // ── Additional Web Development ─────────────────────────────────────────
  {
    id: '11',
    title: 'React & Next.js Frontend',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_15.jpg',
    rating: 4.9,
    reviewCount: '140+',
    duration: '4 Months',
    originalPrice: 22000,
    price: 13000,
    description: 'Build blazing-fast, SEO-optimized web apps with React 18 and Next.js 14. Learn server components, app router, data fetching, and Vercel deployment.',
    features: ['Verifiable Course Certification', 'Next.js App Router Deep-Dive', 'Vercel Deployment Pipeline', 'Full SaaS Landing Page Project'],
    syllabus: [
      'React 18 Fundamentals & Hooks Deep-Dive',
      'Next.js App Router, Layouts & Server Components',
      'Data Fetching Strategies & Caching',
      'Authentication with NextAuth & Middleware',
      'Performance Optimization & Core Web Vitals'
    ]
  },
  {
    id: '12',
    title: 'Laravel & PHP Full Stack',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_16.jpg',
    rating: 4.7,
    reviewCount: '88+',
    duration: '5 Months',
    originalPrice: 20000,
    price: 11000,
    description: 'Build enterprise-grade web platforms using PHP 8 and Laravel 11. Cover MVC, Eloquent ORM, REST APIs, Blade templating, and cPanel deployment.',
    features: ['Verifiable Course Certification', 'Full E-commerce Capstone Project', 'cPanel & VPS Deployment', 'Laravel Sanctum API Auth'],
    syllabus: [
      'PHP 8 OOP & Modern Syntax',
      'Laravel MVC Architecture & Routing',
      'Eloquent ORM & Database Migrations',
      'Building REST APIs with Laravel Sanctum',
      'Deployment, Queue Workers & Scheduled Tasks'
    ]
  },
  {
    id: '13',
    title: 'DevOps & Cloud Engineering',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_17.jpg',
    rating: 4.8,
    reviewCount: '72+',
    duration: '6 Months',
    originalPrice: 30000,
    price: 18000,
    description: 'Master modern DevOps practices: Docker, Kubernetes, CI/CD pipelines, AWS/GCP infrastructure, and monitoring. Become a cloud-ready full-stack engineer.',
    features: ['Verifiable Course Certification', 'AWS Free Tier Lab Access', 'Docker & K8s Hands-on Labs', 'CI/CD GitHub Actions Pipeline'],
    syllabus: [
      'Linux Administration & Bash Scripting',
      'Docker Containerization & Docker Compose',
      'Kubernetes Orchestration & Helm Charts',
      'AWS Core Services: EC2, S3, RDS, Lambda',
      'CI/CD with GitHub Actions & ArgoCD'
    ]
  },
  {
    id: '14',
    title: 'WordPress & WooCommerce Development',
    category: 'Web Development',
    label: 'DEVELOPMENT',
    image: 'assets/images/asset_18.jpg',
    rating: 4.6,
    reviewCount: '210+',
    duration: '3 Months',
    originalPrice: 12000,
    price: 6000,
    description: 'Build professional WordPress websites and fully functional WooCommerce stores. Cover theme development, custom plugins, page builders, and SEO optimization.',
    features: ['Verifiable Course Certification', 'Custom Theme Development', 'WooCommerce Store Setup', 'Yoast SEO & Speed Optimization'],
    syllabus: [
      'WordPress Installation, Themes & Plugins',
      'Elementor & Gutenberg Page Builders',
      'Custom Theme Development with PHP',
      'WooCommerce Setup, Products & Payments',
      'Website SEO, Speed & Security Hardening'
    ]
  },

  // ── Additional Digital Marketing ───────────────────────────────────────
  {
    id: '15',
    title: 'Content Marketing & Copywriting',
    category: 'Digital Marketing',
    label: 'MARKETING',
    image: 'assets/images/asset_19.jpg',
    rating: 4.8,
    reviewCount: '165+',
    duration: '3 Months',
    originalPrice: 11000,
    price: 5500,
    description: 'Write high-converting copy for websites, ads, emails, and social media. Master storytelling frameworks, persuasion psychology, and SEO content strategy.',
    features: ['Verifiable Course Certification', '30-Day Writing Challenge', 'Swipe File of 200+ Hooks', 'Live Copy Critique Sessions'],
    syllabus: [
      'Copywriting Fundamentals & Persuasion Psychology',
      'Headlines, Hooks & Opening Lines',
      'Landing Page & Sales Page Frameworks',
      'Email Sequence Writing & Automation',
      'SEO Blog Writing & Content Calendar Planning'
    ]
  },
  {
    id: '16',
    title: 'YouTube & Video Marketing',
    category: 'Digital Marketing',
    label: 'MARKETING',
    image: 'assets/images/asset_20.jpg',
    rating: 4.7,
    reviewCount: '120+',
    duration: '3 Months',
    originalPrice: 10000,
    price: 5000,
    description: 'Grow a profitable YouTube channel and master video marketing. Learn scripting, filming, editing, thumbnail design, SEO ranking, and channel monetization.',
    features: ['Verifiable Course Certification', 'Full Channel Launch Roadmap', 'Thumbnail A/B Testing Guide', 'YouTube SEO Keyword Toolkit'],
    syllabus: [
      'YouTube Algorithm & Channel Setup Strategy',
      'Video Scripting, Filming & Lighting Basics',
      'Video Editing with DaVinci Resolve',
      'Thumbnail Design & Title Optimization',
      'YouTube SEO, Playlists & Monetization'
    ]
  },
  {
    id: '17',
    title: 'E-Commerce Marketing & Dropshipping',
    category: 'Digital Marketing',
    label: 'MARKETING',
    image: 'assets/images/asset_21.jpg',
    rating: 4.8,
    reviewCount: '98+',
    duration: '4 Months',
    originalPrice: 14000,
    price: 7000,
    description: 'Build and scale profitable e-commerce stores using Shopify, dropshipping, Facebook ads, and influencer partnerships. Launch your first store in 30 days.',
    features: ['Verifiable Course Certification', 'Shopify Store Setup Walkthrough', 'Product Research Toolkit', 'Facebook & TikTok Ads Playbook'],
    syllabus: [
      'E-Commerce Business Models & Niche Research',
      'Shopify Store Build, Themes & Apps',
      'Product Sourcing & Supplier Management',
      'Facebook, Instagram & TikTok Ad Funnels',
      'Scaling, Analytics & Store Automation'
    ]
  },
  {
    id: '18',
    title: 'Affiliate Marketing & Passive Income',
    category: 'Digital Marketing',
    label: 'MARKETING',
    image: 'assets/images/asset_22.jpg',
    rating: 4.6,
    reviewCount: '145+',
    duration: '2 Months',
    originalPrice: 8000,
    price: 4000,
    description: 'Build sustainable passive income streams through affiliate marketing. Learn niche site building, SEO, email funnels, and top affiliate networks like Amazon and CJ.',
    features: ['Verifiable Course Certification', 'Niche Site Blueprint Template', 'Top 50 Affiliate Programs List', 'Email Funnel Automation Setup'],
    syllabus: [
      'Affiliate Marketing Business Model Overview',
      'Niche Research & Site Architecture',
      'SEO Content Strategy for Affiliate Sites',
      'Email List Building & Automation Funnels',
      'Scaling with Paid Traffic & Link Building'
    ]
  }
];

const TOPICS = [
  {
    title: 'UI/UX Design',
    description: 'Master user interface and experience design principles.',
    category: 'Graphic Design'
  },
  {
    title: 'Motion Graphics',
    description: 'Create stunning animations and visual effects.',
    category: 'Graphic Design'
  },
  {
    title: 'Python/Django',
    description: 'Build robust web applications with Python.',
    category: 'Web Development'
  },
  {
    title: 'Digital Marketing',
    description: 'Learn SEO, SEM, and social media strategies.',
    category: 'Digital Marketing'
  },
  {
    title: 'Graphic Design',
    description: 'Master visual communication and branding.',
    category: 'Graphic Design'
  }
];

const PARTNERS = [
  { name: 'Fiverr', img: 'assets/logos/asset_23.jpg' },
  { name: 'Toptal', img: 'assets/logos/asset_24.jpg' },
  { name: '99designs', img: 'assets/logos/asset_25.jpg' },
  { name: 'Upwork', img: 'assets/logos/asset_26.jpg' },
  { name: 'Adobe Stock', img: 'assets/logos/asset_27.jpg' },
  { name: 'Freelancer', img: 'assets/logos/asset_28.jpg' }
];

const REVIEWS = [
  {
    id: 'r2',
    name: 'Mst. Farhana Yasmin',
    courseName: 'Professional Graphics Design',
    role: 'Top-Rated Freelancer on Fiverr',
    avatar: '👩‍🎨',
    rating: 5,
    text: 'The Graphic Design course is extremely practical. From basic color theory to advanced logo case studies, everything was covered. My Fiverr gig started getting order queues after following their marketplace guidelines.'
  },
  {
    id: 'r3',
    name: 'Abrar Chowdhury',
    courseName: 'Advanced Digital Marketing',
    role: 'Growth Marketer at Naogaon Hub',
    avatar: '📈',
    rating: 5,
    text: 'Before joining, I did not know how to budget and run complex advertising campaigns. Getting to spend a real client budget during the course was a game-changer. Recommend it to anyone who wants to start their career!'
  }
];

const GALLERY_MOMENTS = [
  {
    title: 'Classroom Life',
    subtitle: 'Learning the fundamentals',
    image: 'assets/images/asset_29.jpg'
  },
  {
    title: 'Future Pros',
    subtitle: 'Welcoming our tech leaders',
    image: 'assets/images/asset_30.jpg'
  },
  {
    title: 'Hands-on Training',
    subtitle: 'Working on real projects',
    image: 'assets/images/asset_31.jpg'
  },
  {
    title: 'Success Stories',
    subtitle: 'Building bright futures',
    image: 'assets/images/asset_32.jpg'
  }
];

const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Expert Mentorship',
    desc: 'Learn directly from industry veterans with years of hands-on experience and real-world insights.'
  },
  {
    num: '02',
    title: 'Industry Curriculum',
    desc: 'Our courses are continuously updated to align with the latest market trends and technological advancements.'
  },
  {
    num: '03',
    title: 'Career Support',
    desc: 'Get continuous guidance for resume building, interview preparation, and job placement opportunities.'
  },
  {
    num: '04',
    title: 'State-of-the-art Labs',
    desc: 'Practice in fully equipped modern computer labs designed to provide a seamless learning environment.'
  },
  {
    num: '05',
    title: 'Hands-on Projects',
    desc: 'Build a strong portfolio by working on live projects that simulate real industry challenges.'
  },
  {
    num: '06',
    title: 'Global Certification',
    desc: 'Earn a professional, globally recognized qualification upon completion that adds significant value to your professional profile.'
  }
];


;

// Event interface definitions






// 6 Beautiful High-Fidelity Events
const EVENTS_DATA = [
  {
    id: 'ai-workshop',
    title: 'AI & Career Development Workshop 2026',
    category: 'Workshops',
    date: 'June 15, 2026',
    location: 'Dream IT Auditorium, Naogaon',
    summary: 'A landmark event featuring industry leaders guiding 500+ local students on leveraging AI for international freelancing and career acceleration.',
    story: 'On June 15, 2026, Dream IT hosted the highly anticipated AI & Career Development Workshop. The event aimed to bridge the gap between traditional freelancing and modern AI-augmented productivity. Industry leaders shared real-world strategies for leveraging large language models and prompt engineering to improve code quality, speed up design workflows, and win premium contracts. Students had the unique opportunity to showcase their active projects and receive direct feedback from top-rated global freelancers.',
    participants: '500+ Attendees',
    projects: '20+ Projects Showcased',
    certificates: '450+ Issued',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 24,
    image: GALLERY_MOMENTS[2]?.image || 'assets/images/asset_33.jpg',
    features: [
      'Industry expert sessions on prompt engineering & AI integration',
      'Interactive Q&A on winning premium international contracts',
      '20+ custom student project showcases with live mentor critique',
      'One-on-one resume auditing and Fiverr/Upwork profile reviews'
    ],
    speakers: [
      { name: 'Dr. Rakib Hasan', role: 'AI Research Lead', org: 'TechBD Solutions' },
      { name: 'Anisur Rahman', role: 'Top-Rated Plus Freelancer', org: 'Upwork Global' }
    ],
    testimonials: [
      { name: 'Arif Chowdhury', role: 'Full-Stack Student', text: 'The workshop demystified how to pitch to high-value international clients. Directly applying AI-assisted design tricks doubled my speed!' },
      { name: 'Sultana Yesmin', role: 'UI/UX Graduate', text: 'Having my portfolio reviewed live by Anisur was incredibly eye-opening. I landed my first active contract just 3 days later!' }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[0]?.image,
      GALLERY_MOMENTS[1]?.image,
      GALLERY_MOMENTS[2]?.image,
      GALLERY_MOMENTS[3]?.image
    ].filter(Boolean)
  },
  {
    id: 'web-bootcamp',
    title: 'Web Development Bootcamp Marathon',
    category: 'Bootcamps',
    date: 'May 10, 2026',
    location: 'Premium Lab 3, Dream IT Campus',
    summary: 'An intensive 48-hour hands-on coding marathon where students built and deployed 30+ real-world web applications.',
    story: 'The 48-hour Web Development Bootcamp brought together passionate coders in a high-intensity environment. Guided by our expert mentors, participants worked in teams to solve real-world problems using React, Node.js, and modern databases. The sprint ended in a lively showcase where students pitched their live web applications to tech recruiters, securing multiple paid internship offers on the spot.',
    participants: '120+ Coders',
    projects: '30+ Live Web Apps Deployed',
    certificates: '110+ Completed',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 18,
    image: GALLERY_MOMENTS[0]?.image || 'assets/images/asset_34.jpg',
    features: [
      'Continuous 48-hour team collaborative coding sessions',
      'In-depth mentoring on React state management & cloud deployment',
      'Real-time automated code reviews with senior web developers',
      'Live pitching to local and regional tech recruiters'
    ],
    speakers: [
      { name: 'Tanvir Ahmed', role: 'CTO & Architect', org: 'WebCraft Solutions' },
      { name: 'Subrata Paul', role: 'Lead Dev Instructor', org: 'Dream IT' }
    ],
    testimonials: [
      { name: 'Rasel Kabir', role: 'Bootcamp Winner', text: 'Building a fully functional React app under pressure gave me a massive boost of confidence. Best 2 days of my learning journey!' }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[1]?.image,
      GALLERY_MOMENTS[2]?.image,
      GALLERY_MOMENTS[3]?.image
    ].filter(Boolean)
  },
  {
    id: 'prog-contest',
    title: 'Dream IT Programming Contest 2026',
    category: 'Competitions',
    date: 'April 22, 2026',
    location: 'Main Campus Hall',
    summary: 'A high-energy coding competition testing algorithmic knowledge, problem-solving, and speed among our advanced students.',
    story: 'The Dream IT Programming Contest is an annual highlight testing logical thinking, speed, and clean code optimization. Competing across multiple divisions, students solved complex algorithmic challenges. The atmosphere was charged with excitement as live scoreboards tracked team submissions in real-time. Winners received cash rewards, trophies, and premium freelancing equipment sponsorships.',
    participants: '80+ Competitors',
    projects: '3 Winner Podiums',
    certificates: '80+ Badges Issued',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 12,
    image: GALLERY_MOMENTS[1]?.image || 'assets/images/asset_35.jpg',
    features: [
      'Real-time dynamic live scoreboard display',
      'Algorithmic challenges modeled on global standards',
      'Divisions for both beginner and advanced coders',
      'Sponsored technical gear and cash prize pools'
    ],
    speakers: [
      { name: 'Professor M. Rahman', role: 'CSE Department Head', org: 'Rajshahi University' },
      { name: 'Afsir Ahammed', role: 'Founder & Director', org: 'Dream IT Institute' }
    ],
    testimonials: [
      { name: 'Milon Hossain', role: '1st Place Winner', text: 'The problems were challenging yet exciting. Competing under a live timer prepared me immensely for technical recruitment rounds!' }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[2]?.image,
      GALLERY_MOMENTS[3]?.image,
      GALLERY_MOMENTS[0]?.image
    ].filter(Boolean)
  },
  {
    id: 'freelance-seminar',
    title: 'Smart Freelancing & Global Outsource Masterclass',
    category: 'Workshops',
    date: 'March 18, 2026',
    location: 'Naogaon Public Hall',
    summary: 'Unveiling secrets of building top-rated profiles on Upwork and Fiverr, managing international clients, and securing continuous contracts.',
    story: 'Hundreds of aspiring freelancers gathered at the Naogaon Public Hall to attend our comprehensive Smart Freelancing Masterclass. Leading international contract earners unpacked practical tricks: writing magnetic cover letters, pricing projects confidently, avoiding common platform pitfalls, and retaining clients long-term. Mentors performed live profile audits, optimizing student student profiles on-screen for instant impact.',
    participants: '350+ Attendees',
    projects: '50+ Profile Audits',
    certificates: 'Admission Vouchers',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 15,
    image: GALLERY_MOMENTS[3]?.image || 'assets/images/asset_36.jpg',
    features: [
      'Deep-dive into Upwork, Fiverr & LinkedIn search algorithms',
      'Live breakdown of winning client proposals and cover letters',
      'Interactive mock client negotiation and deal-closing sessions',
      'Free real-time profile audits and portfolio improvement advice'
    ],
    speakers: [
      { name: 'Faisal Mahmud', role: 'Top-Rated Plus Expert', org: 'Upwork' },
      { name: 'Nigar Sultana', role: 'Senior UI/UX Freelancer', org: 'Fiverr Pro' }
    ],
    testimonials: [
      { name: 'Farhana Islam', role: 'New Freelancer', text: "The proposal writing tips were pure gold. I rewrote my cover letter template based on Faisal's advice and got a response in 10 minutes!" }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[3]?.image,
      GALLERY_MOMENTS[0]?.image,
      GALLERY_MOMENTS[2]?.image
    ].filter(Boolean)
  },
  {
    id: 'graphics-hackathon',
    title: 'Creative Graphics Design Hackathon',
    category: 'Competitions',
    date: 'February 05, 2026',
    location: 'Creative Arts Lab, Dream IT',
    summary: 'Visual designers collaborated in teams for 24 hours to design comprehensive branding packages for local startups and small businesses.',
    story: 'The Creative Graphics Design Hackathon challenged students to push their visual boundaries. Working under a strict 24-hour limit, designers produced modern logos, social media visual assets, brand style books, and interactive mockup interfaces for local small businesses in Naogaon. The event fostered peer collaboration and taught students how to meet real-world branding demands with professionalism and artistic depth.',
    participants: '90+ Designers',
    projects: '15 Brand Identities',
    certificates: '15 Portfolios Completed',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 16,
    image: GALLERY_MOMENTS[2]?.image || 'assets/images/asset_37.jpg',
    features: [
      'Real-world business design briefings & strict timeline targets',
      'Intense team collaboration, brainstorming & style coordination',
      'Portfolio creation and mockup presentation mentorship',
      'Constructive critique from agency art directors and founders'
    ],
    speakers: [
      { name: 'Sajid Khan', role: 'Art Director', org: 'Ogilvy Bangladesh' }
    ],
    testimonials: [
      { name: 'Mehedi Hasan', role: 'Graphic Design Student', text: "Working for a real local business under pressure felt like a real agency job. It's the absolute best item on my portfolio now!" }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[0]?.image,
      GALLERY_MOMENTS[1]?.image,
      GALLERY_MOMENTS[3]?.image
    ].filter(Boolean)
  },
  {
    id: 'annual-meetup',
    title: 'Alumni & Student Annual Meetup 2026',
    category: 'Career Events',
    date: 'January 10, 2026',
    location: 'Dream IT Rooftop Garden',
    summary: 'A celebration of success where graduated alumni shared their industry journeys, networked with current students, and offered job placements.',
    story: 'Our annual Alumni & Student Meetup celebrated the expanding Dream IT family. Dozens of graduated students, now working as high-earning freelancers or team leads in major software firms, returned to share their journeys. They mentored current students, offered practical advice, and conducted recruitment interviews, bridging the gap between classroom theory and real corporate success.',
    participants: '250+ Attendees',
    projects: '15 Placement Offers',
    certificates: 'Honorary Awards',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 30,
    image: GALLERY_MOMENTS[1]?.image || 'assets/images/asset_38.jpg',
    features: [
      'Open networking session overlooking the Naogaon landscape',
      'Interactive panel sharing career pivot & contract acceleration stories',
      'Direct referral interviews and student resume drop-offs',
      'Honorary awards recognizing top freelancing graduates of the year'
    ],
    speakers: [
      { name: 'Sufian Chowdhury', role: 'Freelancing Alumni Lead', org: 'Dream IT Network' },
      { name: 'Tahmina Akhter', role: 'Software Engineer', org: 'DynamicTech' }
    ],
    testimonials: [
      { name: 'Kamrul Islam', role: 'Current Software Student', text: 'Talking directly with seniors who graduated 2 years ago and now earn $2,000+ per month was incredibly inspiring. They showed me my target path is fully achievable!' }
    ],
    galleryPhotos: [
      GALLERY_MOMENTS[3]?.image,
      GALLERY_MOMENTS[2]?.image,
      GALLERY_MOMENTS[0]?.image
    ].filter(Boolean)
  },

  // ── 3 more Workshops ────────────────────────────────────────────────────
  {
    id: 'ux-research-workshop',
    title: 'UX Research & Usability Testing Workshop',
    category: 'Workshops',
    date: 'July 20, 2026',
    location: 'Dream IT Design Lab, Naogaon',
    summary: 'An immersive full-day workshop covering user interview techniques, usability testing methods, and translating findings into actionable design improvements.',
    story: 'Designers and product teams gathered for a focused day of hands-on UX research practice. Participants conducted live user interviews with real volunteers, synthesized data using affinity mapping, and ran moderated usability tests on existing apps. By the end of the day, every attendee had produced a UX audit report with prioritized design recommendations — a portfolio-ready deliverable.',
    participants: '80+ Designers',
    projects: '12 UX Audit Reports',
    certificates: '75+ Issued',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 14,
    image: GALLERY_MOMENTS[0]?.image || 'assets/images/asset_39.jpg',
    features: [
      'Live user interview practice with real volunteer participants',
      'Affinity mapping and insight synthesis sessions',
      'Moderated usability testing on real mobile applications',
      'Portfolio-ready UX audit report production'
    ],
    speakers: [
      { name: 'Nadia Islam', role: 'Senior UX Researcher', org: 'Pathao Digital' },
      { name: 'Arman Hossain', role: 'Product Designer', org: 'Shohoz' }
    ],
    testimonials: [
      { name: 'Sadia Rahman', role: 'UI/UX Student', text: 'Interviewing real users live was nerve-wracking but incredibly valuable. My whole approach to design thinking has completely shifted.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[2]?.image, GALLERY_MOMENTS[3]?.image ].filter(Boolean)
  },
  {
    id: 'seo-masterclass',
    title: 'Technical SEO & Link Building Masterclass',
    category: 'Workshops',
    date: 'August 5, 2026',
    location: 'Naogaon Tech Hub',
    summary: 'A deep-dive technical SEO workshop covering Core Web Vitals, structured data, backlink outreach, and advanced Google Search Console analysis.',
    story: 'Over 200 digital marketers and web developers attended this half-day technical SEO intensive. Experts walked through live site audits using Screaming Frog and Ahrefs, demonstrated Core Web Vitals optimization, and ran a practical link-building outreach campaign from scratch. Attendees left with a fully customized SEO audit template and a 90-day ranking action plan for their own projects.',
    participants: '200+ Marketers & Devs',
    projects: '30+ Live Site Audits',
    certificates: '185+ Issued',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 10,
    image: GALLERY_MOMENTS[3]?.image || 'assets/images/asset_40.jpg',
    features: [
      'Live technical SEO site audit with Screaming Frog',
      'Core Web Vitals optimization hands-on session',
      'Backlink prospecting and email outreach workshop',
      'Custom 90-day SEO action plan for every attendee'
    ],
    speakers: [
      { name: 'Imran Kabir', role: 'Head of SEO', org: 'DigitalBD Agency' },
      { name: 'Shirin Akter', role: 'Content Strategist', org: 'RankUp Solutions' }
    ],
    testimonials: [
      { name: 'Rubel Ahmed', role: 'Freelance Marketer', text: 'The live audit on my own website was priceless. I fixed 3 critical issues the same evening and saw rankings improve within a week.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[2]?.image, GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[1]?.image ].filter(Boolean)
  },
  {
    id: 'python-ai-workshop',
    title: 'Python for AI & Machine Learning Workshop',
    category: 'Workshops',
    date: 'September 12, 2026',
    location: 'Dream IT Computer Lab 1',
    summary: 'Hands-on introduction to machine learning concepts using Python, scikit-learn, and TensorFlow with real datasets and live model training exercises.',
    story: 'This intensive one-day Python AI workshop attracted both developers and data enthusiasts eager to enter the machine learning space. Participants trained their first classification and regression models using scikit-learn, visualized datasets with matplotlib, and built a simple neural network with TensorFlow Keras. Every attendee received a Jupyter notebook bundle to continue practicing at home.',
    participants: '60+ Developers',
    projects: '5 ML Models Built',
    certificates: '55+ Issued',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 11,
    image: GALLERY_MOMENTS[2]?.image || 'assets/images/asset_41.jpg',
    features: [
      'Introduction to NumPy, Pandas & data visualization',
      'Classification & regression model training with scikit-learn',
      'Neural network basics with TensorFlow Keras',
      'Jupyter notebook bundle for continued home practice'
    ],
    speakers: [
      { name: 'Dr. Farhan Uddin', role: 'ML Engineer', org: 'DataMinds BD' },
      { name: 'Lamia Sultana', role: 'AI Research Associate', org: 'BUET' }
    ],
    testimonials: [
      { name: 'Nabil Hasan', role: 'Web Dev Student', text: 'I trained my first real ML model in under 3 hours. The workshop made AI feel achievable, not intimidating.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[3]?.image, GALLERY_MOMENTS[1]?.image ].filter(Boolean)
  },

  // ── 3 more Bootcamps ────────────────────────────────────────────────────
  {
    id: 'mobile-dev-bootcamp',
    title: 'React Native Mobile App Bootcamp',
    category: 'Bootcamps',
    date: 'June 28, 2026',
    location: 'Dream IT Campus, Lab 2',
    summary: 'A 3-day intensive bootcamp where students built and published cross-platform mobile applications for Android and iOS using React Native and Expo.',
    story: 'Thirty aspiring mobile developers participated in a focused 3-day sprint building real cross-platform apps. Teams designed, developed, and published functional apps to Expo Go within 72 hours. Mentors guided participants through navigation, state management with Zustand, REST API integration, and push notification setup. Three teams had their apps featured in the Dream IT digital showcase.',
    participants: '30+ Mobile Devs',
    projects: '10 Published Mobile Apps',
    certificates: '28+ Completed',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 9,
    image: GALLERY_MOMENTS[1]?.image || 'assets/images/asset_42.jpg',
    features: [
      'React Native & Expo project setup from scratch',
      'Navigation, tabs and stack with React Navigation',
      'REST API integration and state management with Zustand',
      'Publishing to Expo Go and app store submission walkthrough'
    ],
    speakers: [
      { name: 'Jahid Hassan', role: 'Mobile Lead Developer', org: 'AppCraft BD' }
    ],
    testimonials: [
      { name: 'Tania Begum', role: 'React Native Bootcamp Graduate', text: 'I had never touched mobile development before. By day 3 I had a working app on my phone that I built myself!' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[2]?.image, GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[3]?.image ].filter(Boolean)
  },
  {
    id: 'design-sprint-bootcamp',
    title: 'Product Design Sprint Bootcamp',
    category: 'Bootcamps',
    date: 'July 14, 2026',
    location: 'Creative Hub, Dream IT',
    summary: 'A 5-day Google Design Sprint experience where mixed teams tackled real startup problems, going from research to tested prototype in record time.',
    story: 'Following the Google Design Sprint methodology, teams of 5 were paired with real local startups facing product challenges. Over 5 days they mapped problems, sketched solutions, created high-fidelity Figma prototypes, and validated them with real users. The final presentations attracted 3 Dhaka-based startup founders who expressed interest in hiring sprint participants.',
    participants: '25+ Designers & PMs',
    projects: '5 Validated Prototypes',
    certificates: '25+ Issued',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 20,
    image: GALLERY_MOMENTS[3]?.image || 'assets/images/asset_43.jpg',
    features: [
      'Full Google Design Sprint 5-day methodology',
      'Problem mapping, How Might We & crazy 8s ideation',
      'High-fidelity Figma prototype creation under time pressure',
      'Real user testing sessions and iteration rounds'
    ],
    speakers: [
      { name: 'Priya Das', role: 'Product Manager', org: 'Chaldal' },
      { name: 'Rafiq Miah', role: 'Design Sprint Facilitator', org: 'Dream IT' }
    ],
    testimonials: [
      { name: 'Asif Iqbal', role: 'UI/UX Student', text: 'Working with a real startup on a real problem was completely different from classroom exercises. I learned more in 5 days than in months.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[3]?.image, GALLERY_MOMENTS[0]?.image ].filter(Boolean)
  },
  {
    id: 'data-bootcamp',
    title: 'Data Analytics & Power BI Bootcamp',
    category: 'Bootcamps',
    date: 'August 22, 2026',
    location: 'Dream IT Analytics Lab',
    summary: 'An intensive weekend bootcamp covering Excel, SQL, and Power BI to help students build interactive business dashboards from raw datasets.',
    story: 'Business analysts, accountants, and developers joined this weekend data bootcamp to level up their analytics skills. Starting from raw CSV files, participants cleaned data in Excel, queried it with SQL, and built fully interactive Power BI dashboards. By Sunday afternoon every participant had a publishable dashboard tracking KPIs for a simulated e-commerce business.',
    participants: '45+ Analysts',
    projects: '15 Power BI Dashboards',
    certificates: '42+ Issued',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 8,
    image: GALLERY_MOMENTS[0]?.image || 'assets/images/asset_44.jpg',
    features: [
      'Data cleaning and transformation in Excel',
      'SQL queries for data extraction and aggregation',
      'Power BI data modeling and DAX fundamentals',
      'Interactive dashboard design and report publishing'
    ],
    speakers: [
      { name: 'Kamal Hossain', role: 'Senior Data Analyst', org: 'BRAC Bank' }
    ],
    testimonials: [
      { name: 'Mithila Chowdhury', role: 'Accounting Graduate', text: 'I never thought I could build a professional dashboard. The bootcamp broke it down so clearly I finished mine before everyone else!' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[3]?.image, GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[2]?.image ].filter(Boolean)
  },

  // ── 3 more Competitions ─────────────────────────────────────────────────
  {
    id: 'ui-challenge',
    title: 'National UI Design Challenge 2026',
    category: 'Competitions',
    date: 'May 30, 2026',
    location: 'Dream IT Main Hall',
    summary: 'A timed UI design battle where participants redesigned a real Bangladeshi app UI in 4 hours and presented to a panel of senior product designers.',
    story: 'Fifty designers competed in this high-stakes UI redesign challenge. Each participant received the same brief: redesign a popular but visually outdated local app UI within 4 hours. Judged on aesthetics, usability, accessibility, and presentation quality, the top 3 winners received premium Figma memberships, freelancing equipment, and direct introductions to hiring product teams.',
    participants: '50+ Designers',
    projects: '50 UI Redesigns',
    certificates: '50+ Participation Badges',
    videoAvailable: false,
    videoUrl: '',
    photoCount: 18,
    image: GALLERY_MOMENTS[2]?.image || 'assets/images/asset_45.jpg',
    features: [
      'Timed 4-hour live UI redesign challenge',
      'Judged by senior product designers from top Bangladesh tech firms',
      'Prizes include Figma memberships and freelancing gear',
      'Direct introductions to hiring product teams'
    ],
    speakers: [
      { name: 'Roksana Parvin', role: 'Head of Product Design', org: 'bKash' },
      { name: 'Tanvir Islam', role: 'UX Lead', org: 'Nagad' }
    ],
    testimonials: [
      { name: 'Zarif Ahmed', role: '1st Place Winner', text: 'Competing against 49 other designers for real judges was the best pressure test I could have asked for. My portfolio has never looked stronger.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[3]?.image ].filter(Boolean)
  },
  {
    id: 'marketing-olympiad',
    title: 'Digital Marketing Olympiad 2026',
    category: 'Competitions',
    date: 'April 10, 2026',
    location: 'Naogaon Convention Center',
    summary: 'Teams of 3 competed to plan, launch, and optimize a live Facebook and Google Ads campaign within a 6-hour window with a shared test budget.',
    story: 'The Digital Marketing Olympiad was Dream IT\'s most competitive event yet. Teams of 3 received a ৳5,000 shared ad budget and 6 hours to plan, launch, and optimize live Facebook and Google Ads campaigns for a test product. Real metrics — CTR, CPC, conversions — determined the winners. The top team achieved a 12x ROAS, stunning the panel of marketing judges.',
    participants: '60+ Marketers',
    projects: '20 Live Ad Campaigns',
    certificates: '55+ Issued',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 13,
    image: GALLERY_MOMENTS[1]?.image || 'assets/images/asset_46.jpg',
    features: [
      'Live ad campaign launch with real shared budget',
      'Real-time ROAS and CTR performance judging',
      'Google Ads & Facebook Business Manager competition',
      'Expert panel debrief and winning strategy breakdown'
    ],
    speakers: [
      { name: 'Shafiq Rahman', role: 'Performance Marketing Lead', org: 'TBWA Bangladesh' }
    ],
    testimonials: [
      { name: 'Nasreen Sultana', role: 'Team Captain', text: 'Running real ads with real money in a competition setting was both terrifying and exhilarating. We learned more in 6 hours than weeks of theory.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[2]?.image, GALLERY_MOMENTS[3]?.image ].filter(Boolean)
  },
  {
    id: 'video-editing-contest',
    title: 'Creative Video Editing Contest',
    category: 'Competitions',
    date: 'March 5, 2026',
    location: 'Dream IT Media Lab',
    summary: 'Video editors competed to produce the best 60-second promotional reel from raw footage provided on the day, judged on storytelling, pacing, and visual impact.',
    story: 'Armed with the same raw footage package, 35 video editors had 3 hours to craft a 60-second promotional reel for a fictional Dream IT course launch. Judges evaluated storytelling structure, color grading, sound design, and motion graphics. The winning reel was adopted as Dream IT\'s official social media ad, giving the winner real-world publishing credits.',
    participants: '35+ Video Editors',
    projects: '35 Promotional Reels',
    certificates: '35+ Participation Badges',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 10,
    image: GALLERY_MOMENTS[3]?.image || 'assets/images/asset_47.jpg',
    features: [
      'Same raw footage pack provided to all contestants',
      '3-hour timed edit with Premiere Pro or DaVinci Resolve',
      'Judged on storytelling, color grading and sound design',
      'Winning reel published as an official Dream IT ad'
    ],
    speakers: [
      { name: 'Sabbir Khan', role: 'Senior Video Producer', org: 'Channel i' }
    ],
    testimonials: [
      { name: 'Emon Roy', role: 'Motion Graphics Student', text: 'Knowing my edit might become a real published ad pushed me to give everything. The competition format is the best learning tool I have encountered.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[2]?.image, GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[0]?.image ].filter(Boolean)
  },

  // ── 2 more Career Events ────────────────────────────────────────────────
  {
    id: 'career-fair-2026',
    title: 'Dream IT Tech Career Fair 2026',
    category: 'Career Events',
    date: 'October 15, 2026',
    location: 'Dream IT Campus, All Floors',
    summary: 'Dream IT\'s biggest career fair brought 20 tech companies to campus offering on-spot interviews, internships, and entry-level job placements to graduates.',
    story: 'The Dream IT Tech Career Fair 2026 was a landmark event for our graduates. Twenty technology companies — ranging from local startups to regional software houses — set up recruitment booths across all three floors of the campus. Over 300 students attended, submitting CVs and attending on-spot technical interviews. By the end of the day, 45 students had received formal job offers or internship confirmations.',
    participants: '300+ Graduates & Students',
    projects: '45 Job Offers & Internships',
    certificates: 'Participation Certificates',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 35,
    image: GALLERY_MOMENTS[2]?.image || 'assets/images/asset_48.jpg',
    features: [
      '20 tech companies with live recruitment booths',
      'On-spot technical interviews and CV drops',
      'Resume review stations with HR professionals',
      '45 confirmed job offers and internship placements'
    ],
    speakers: [
      { name: 'Arafat Hossain', role: 'HR Director', org: 'TechnoSoft BD' },
      { name: 'Mim Akter', role: 'Campus Recruitment Lead', org: 'Reve Systems' }
    ],
    testimonials: [
      { name: 'Shakib Chowdhury', role: 'MERN Graduate', text: 'I walked in nervous and walked out with an offer letter. The Career Fair completely changed my life trajectory.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[1]?.image, GALLERY_MOMENTS[3]?.image ].filter(Boolean)
  },
  {
    id: 'freelance-award-night',
    title: 'Freelancing Excellence Award Night 2026',
    category: 'Career Events',
    date: 'December 20, 2026',
    location: 'Dream IT Auditorium',
    summary: 'Annual ceremony recognising top-earning freelancers from the Dream IT alumni community, celebrating milestones and inspiring the next cohort of graduates.',
    story: 'The Freelancing Excellence Award Night is Dream IT\'s most glamorous annual tradition. This year\'s ceremony celebrated 12 outstanding alumni who collectively earned over $150,000 in freelancing revenue within their first year of graduation. Awardees shared their journeys on stage, and new graduates were inducted into the Dream IT Freelancers\' Hall of Fame.',
    participants: '180+ Alumni & Students',
    projects: '$150K+ Combined Earnings',
    certificates: '12 Excellence Awards',
    videoAvailable: true,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    photoCount: 28,
    image: GALLERY_MOMENTS[1]?.image || 'assets/images/asset_49.jpg',
    features: [
      '12 excellence awards for top-earning alumni',
      'Live on-stage earnings milestone announcements',
      'Hall of Fame induction ceremony for new graduates',
      'Networking dinner with established freelancers'
    ],
    speakers: [
      { name: 'Afsir Ahammed', role: 'Founder & Director', org: 'Dream IT Institute' },
      { name: 'Riya Begum', role: '2025 Top Earner — $28K', org: 'Fiverr Pro' }
    ],
    testimonials: [
      { name: 'Hasib Uddin', role: 'Award Recipient', text: 'Being recognized on stage in front of 180 people for my freelancing milestones was a moment I will never forget. Dream IT made this possible.' }
    ],
    galleryPhotos: [ GALLERY_MOMENTS[3]?.image, GALLERY_MOMENTS[0]?.image, GALLERY_MOMENTS[2]?.image ].filter(Boolean)
  }
];

const CATEGORIES = [
  'All Events',
  'Workshops',
  'Bootcamps',
  'Competitions',
  'Career Events'
];


// Export variables to global window so they are fully available
window.COURSES = COURSES;
window.TOPICS = TOPICS;
window.PARTNERS = PARTNERS;
window.REVIEWS = REVIEWS;
window.GALLERY_MOMENTS = GALLERY_MOMENTS;
window.WHY_CHOOSE_US = WHY_CHOOSE_US;
window.EVENTS_DATA = EVENTS_DATA;
window.CATEGORIES = CATEGORIES;
