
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

// ==========================================
// DREAM IT COMPUTER ACADEMY - JS ENGINE
// ==========================================

// Global state container
const state = {
  activeTab: 'home', // home, courses, events, about, contact
  enrollments: [],
  selectedCourseId: null,
  courseSearchQuery: '',
  courseSelectedCategory: 'all',
  eventSearchQuery: '',
  eventSelectedCategory: 'All Events',
  eventCurrentPage: 1,
  eventHasPaginated: false,
  eventPaginationMode: 'loadmore',

  // Carousel tracking
  carouselCurrentIndex: 0,
  carouselIsTransitioning: false,
  carouselTouchStartX: 0,
  carouselTouchCurrentX: 0,
  carouselIsDragging: false,
  carouselDragStartX: 0,
  carouselDragTrackX: 0,

  // Event modal photo gallery
  activePhotoEvent: null,
  activePhotoIndex: null,

  // Syllabus PDF parameters
  pdfPage: 1,
  pdfZoom: 100,

  // Discount timer state
  timeLeft: { hours: 4, minutes: 59, seconds: 11 }
};

// ==========================================
// 1. INITIALIZATION & LOCALSTORAGE SYSTEM
// ==========================================
function init() {
  initEnrollments();
  setupEventListeners();
  startDiscountTimer();
  renderPartners();

  // Initial Routing
  handleRouting();
}

function initEnrollments() {
  const saved = localStorage.getItem('dreamit_enrollments');
  if (saved) {
    try {
      state.enrollments = JSON.parse(saved);
    } catch (err) {
      console.error('Error parsing student enrollments', err);
    }
  } else {
    // Initial placeholder enrollment for a beautiful stats panel
    const defaultEnrollment = [
      {
        courseId: '1', // Professional Graphics Design
        enrolledAt: new Date().toISOString(),
        progress: 40,
        status: 'active'
      }
    ];
    state.enrollments = defaultEnrollment;
    localStorage.setItem('dreamit_enrollments', JSON.stringify(defaultEnrollment));
  }
}

function saveEnrollments() {
  localStorage.setItem('dreamit_enrollments', JSON.stringify(state.enrollments));
}

// ==========================================
// 2. EVENT BINDING & GENERAL LISTENERS
// ==========================================
function setupEventListeners() {
  // Hash Routing
  window.addEventListener('hashchange', handleRouting);

  // Navigation button binds
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = btn.getAttribute('data-tab');
      navigateToTab(tab);
    });
  });

  // Mobile menu triggers
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDropdown = document.getElementById('mobile-dropdown');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  mobileToggle.addEventListener('click', () => {
    const isClosed = mobileDropdown.classList.contains('hidden');
    if (isClosed) {
      mobileDropdown.classList.remove('hidden');
      hamburgerIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
    } else {
      mobileDropdown.classList.add('hidden');
      hamburgerIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
  });

  // Logo home triggers
  document.getElementById('logo-trigger').addEventListener('click', () => {
    navigateToTab('home');
  });
  document.getElementById('footer-logo-trigger').addEventListener('click', () => {
    navigateToTab('home');
  });

  // Scroll backgrounds scroll spy
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  window.addEventListener('scroll', handleScrollSpy, { passive: true });

  // CTAs Hero triggers
  document.getElementById('hero-explore-courses').addEventListener('click', () => {
    navigateToTab('courses');
  });
  document.getElementById('hero-contact-admissions').addEventListener('click', () => {
    navigateToAnchor('contact-us');
  });

  // Courses banner triggers
  document.getElementById('banner-browse-courses').addEventListener('click', () => {
    navigateToTab('courses');
  });

  // Gallery section triggers
  document.getElementById('gallery-view-all-events').addEventListener('click', () => {
    navigateToTab('events');
  });

  // Footer special guides
  document.getElementById('footer-nav-about').addEventListener('click', () => {
    navigateToAnchor('about-us');
  });
  document.getElementById('footer-nav-contact').addEventListener('click', () => {
    navigateToAnchor('contact-us');
  });

  // Countdown timer CTA enroll triggers
  document.getElementById('enroll-discount-trigger').addEventListener('click', () => {
    // Lead to Full Stack course (id: 2) detail view
    window.location.hash = '#course/2';
  });
  document.getElementById('close-discount-slider').addEventListener('click', () => {
    document.getElementById('discount-slider').style.display = 'none';
  });

  // Course catalogue input binds
  const courseInput = document.getElementById('course-search-input');
  if (courseInput) {
    courseInput.addEventListener('input', (e) => {
      state.courseSearchQuery = e.target.value;
      renderCoursesCatalog();
    });
  }

  // Event catalogue search input
  const eventInput = document.getElementById('event-search-input');
  if (eventInput) {
    eventInput.addEventListener('input', (e) => {
      state.eventSearchQuery = e.target.value;
      state.eventCurrentPage = 1;
      state.eventHasPaginated = false;
      state.eventPaginationMode = 'loadmore';
      renderEventsCatalog();
    });
  }

  // Modals portal click-outside closing
  const eventModal = document.getElementById('event-detail-modal');
  eventModal.addEventListener('click', (e) => {
    if (e.target === eventModal) {
      closeEventModal();
    }
  });

  const shareModal = document.getElementById('share-modal');
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      closeShareModal();
    }
  });

  // Lightbox overlay click closing
  const lightbox = document.getElementById('lightbox-viewer');
  lightbox.addEventListener('click', (e) => {
    const isImage = e.target.tagName === 'IMG';
    const isButton = e.target.closest('button');
    if (!isImage && !isButton) {
      closeLightbox();
    }
  });

  // Lightbox slider button triggers
  document.getElementById('close-lightbox').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => navigateLightbox(1));

  // Keyboard accessibility
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeEventModal();
      closeLightbox();
      closeShareModal();
    }
    if (lightbox.style.display === 'flex') {
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    }
  });

  // Set current year inside footer
  document.getElementById('current-year').innerText = new Date().getFullYear();
}

// ==========================================
// 3. SPA ROUTING & SCHEMAS
// ==========================================
function handleRouting() {
  const hash = window.location.hash || '#home';
  closeMobileDropdown();

  // Reset detail states unless we are entering one
  if (!hash.startsWith('#course/')) {
    state.selectedCourseId = null;
    document.getElementById('course-detail-viewport').style.display = 'none';
  }

  if (hash === '#home') {
    state.activeTab = 'home';
    showView('home-view');
    window.scrollTo({ top: 0, behavior: 'auto' });
    renderHomeCoursesCarousel();
    renderGalleryHighlights();
  } else if (hash === '#courses') {
    state.activeTab = 'courses';
    showView('courses-view');
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Restore catalgoue grid display
    document.getElementById('catalogue-courses-grid').style.display = 'grid';
    renderCoursesCatalog();
  } else if (hash === '#events') {
    state.activeTab = 'events';
    showView('events-view');
    window.scrollTo({ top: 0, behavior: 'auto' });
    renderEventsCatalog();
  } else if (hash === '#about') {
    state.activeTab = 'home';
    showView('home-view');
    scrollToSection('about-us');
  } else if (hash === '#contact') {
    state.activeTab = 'home';
    showView('home-view');
    scrollToSection('contact-us');
  } else if (hash.startsWith('#course/')) {
    state.activeTab = 'courses';
    showView('courses-view');
    const courseId = hash.split('/')[1];
    state.selectedCourseId = courseId;

    // Hide standard catalogue grid and display Detail panel
    document.getElementById('catalogue-courses-grid').style.display = 'none';
    renderCourseDetailPage(courseId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  updateHeaderNavHighlight();
}

function showView(viewId) {
  document.querySelectorAll('.spa-section').forEach(view => {
    if (view.id === viewId) {
      view.style.display = 'block';
      setTimeout(() => {
        view.classList.add('active');
      }, 50);
    } else {
      view.classList.remove('active');
      view.style.display = 'none';
    }
  });
}

function navigateToTab(tabId) {
  if (tabId === 'about') {
    window.location.hash = '#about';
  } else if (tabId === 'contact') {
    window.location.hash = '#contact';
  } else if (tabId === 'home') {
    window.location.hash = '#home';
  } else if (tabId === 'courses') {
    window.location.hash = '#courses';
  } else if (tabId === 'events') {
    window.location.hash = '#events';
  }
}

function navigateToAnchor(anchorId) {
  if (state.activeTab !== 'home') {
    window.location.hash = `#${anchorId.replace('-us', '')}`;
  } else {
    scrollToSection(anchorId);
  }
}

function scrollToSection(id) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
}

function closeMobileDropdown() {
  document.getElementById('mobile-dropdown').classList.add('hidden');
  document.getElementById('hamburger-icon').classList.remove('hidden');
  document.getElementById('close-icon').classList.add('hidden');
}

// ==========================================
// 4. SCROLL BACKGROUNDS & SCROLL SPY
// ==========================================
function handleHeaderScroll() {
  const header = document.getElementById('main-header');
  const container = document.getElementById('header-container');
  const logoText = document.getElementById('logo-text');
  const nav = document.getElementById('desktop-nav');
  const toggle = document.getElementById('mobile-menu-toggle');

  const isScrolled = window.scrollY > 20;

  if (isScrolled) {
    header.className = 'fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 md:px-8';
    container.className = 'mx-auto max-w-6xl bg-white/92 backdrop-blur-md border border-slate-200/60 shadow-lg rounded-2xl px-6 transition-all duration-300';
    logoText.className = 'font-display font-black text-xl sm:text-2xl tracking-tighter leading-none shrink-0 whitespace-nowrap text-primary transition-all duration-300';

    if (nav) {
      nav.className = 'hidden md:flex items-center gap-1.5 p-1 rounded-full border bg-slate-100/70 border-slate-200/50 transition-all duration-300';
      nav.querySelectorAll('.nav-btn').forEach(btn => {
        const isActive = btn.classList.contains('active');
        btn.className = `nav-btn relative px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide cursor-pointer transition-all duration-200 ${
          isActive ? 'text-white font-bold bg-primary shadow-sm' : 'text-slate-600 hover:text-[#002068] hover:bg-slate-200/40'
        }`;
      });
    }

    if (toggle) {
      toggle.className = 'md:hidden p-2 rounded-xl border cursor-pointer text-slate-800 bg-slate-50 border-slate-200/80 hover:bg-slate-100 transition-all duration-300';
    }
  } else {
    header.className = 'fixed top-0 left-0 right-0 z-50 pt-0 px-0';
    container.className = 'mx-auto max-w-7xl bg-transparent border-transparent shadow-none px-4 sm:px-6 lg:px-8 transition-all duration-300';
    logoText.className = 'font-display font-black text-xl sm:text-2xl tracking-tighter leading-none shrink-0 whitespace-nowrap text-white transition-all duration-300';

    if (nav) {
      nav.className = 'hidden md:flex items-center gap-1.5 p-1 rounded-full border bg-white/5 border-white/10 transition-all duration-300';
      nav.querySelectorAll('.nav-btn').forEach(btn => {
        const isActive = btn.classList.contains('active');
        btn.className = `nav-btn relative px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide cursor-pointer transition-all duration-200 ${
          isActive ? 'text-primary font-bold bg-white shadow-md' : 'text-white/80 hover:text-white hover:bg-white/5'
        }`;
      });
    }

    if (toggle) {
      toggle.className = 'md:hidden p-2 rounded-xl border cursor-pointer text-white bg-white/10 border-white/15 hover:bg-white/15 transition-all duration-300';
    }
  }
}

function handleScrollSpy() {
  if (state.activeTab !== 'home') return;

  const aboutEl = document.getElementById('about-us');
  const contactEl = document.getElementById('contact-us');
  const viewportHeight = window.innerHeight;

  let currentSection = 'home';

  if (contactEl) {
    const rect = contactEl.getBoundingClientRect();
    if (rect.top <= viewportHeight * 0.6) {
      currentSection = 'contact';
    }
  }

  if (currentSection === 'home' && aboutEl) {
    const rect = aboutEl.getBoundingClientRect();
    const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
    const visibilityRatio = visibleHeight / Math.min(viewportHeight, rect.height || 1);
    if (rect.top <= viewportHeight * 0.55 && visibilityRatio > 0.35) {
      currentSection = 'about';
    }
  }

  updateActiveNavButton(currentSection);
}

function updateHeaderNavHighlight() {
  // Hash routing triggers standard tab updates
  const hash = window.location.hash || '#home';
  let targetTab = 'home';
  if (hash.startsWith('#course/')) targetTab = 'courses';
  else if (hash === '#courses') targetTab = 'courses';
  else if (hash === '#events') targetTab = 'events';
  else if (hash === '#about') targetTab = 'about';
  else if (hash === '#contact') targetTab = 'contact';

  updateActiveNavButton(targetTab);
}

function updateActiveNavButton(tabId) {
  const isScrolled = window.scrollY > 20;

  // Desktop active highlighting update
  document.querySelectorAll('#desktop-nav .nav-btn').forEach(btn => {
    const btnTab = btn.getAttribute('data-tab');
    const isActive = btnTab === tabId;

    if (isActive) {
      btn.classList.add('active');
      btn.className = `nav-btn relative px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide cursor-pointer transition-all duration-200 text-white font-bold bg-primary shadow-sm ${
        isScrolled ? 'text-white bg-primary shadow-sm' : 'text-primary bg-white shadow-md'
      }`;
    } else {
      btn.classList.remove('active');
      btn.className = `nav-btn relative px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide cursor-pointer transition-all duration-200 ${
        isScrolled ? 'text-slate-600 hover:text-[#002068] hover:bg-slate-200/40' : 'text-white/80 hover:text-white hover:bg-white/5'
      }`;
    }
  });

  // Mobile active highlighting indicator update
  document.querySelectorAll('#mobile-dropdown .mobile-nav-btn').forEach(btn => {
    const btnTab = btn.getAttribute('data-tab');
    const isActive = btnTab === tabId;
    const indicator = btn.querySelector('.dot-indicator');

    if (isActive) {
      btn.className = 'mobile-nav-btn w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm cursor-pointer bg-primary/5 text-primary transition-colors';
      if (indicator) indicator.classList.remove('hidden');
    } else {
      btn.className = 'mobile-nav-btn w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm cursor-pointer text-slate-600 hover:bg-slate-50 transition-colors';
      if (indicator) indicator.classList.add('hidden');
    }
  });
}

// ==========================================
// 5. PARTNERS LOGO SLIDER
// ==========================================
function renderPartners() {
  const track = document.getElementById('partners-track');
  if (!track) return;

  track.innerHTML = '';
  window.PARTNERS.forEach(p => {
    const logoDiv = document.createElement('div');
    logoDiv.className = 'h-10 md:h-12 w-28 md:w-36 flex items-center justify-center grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-300';
    logoDiv.innerHTML = `<img src="${p.img}" alt="${p.name}" class="h-full w-auto object-contain" />`;
    track.appendChild(logoDiv);
  });
}

// ==========================================
// 6. DRAGGABLE COURSES CAROUSEL (HOME)
// ==========================================
function renderHomeCoursesCarousel() {
  const categoryContainer = document.getElementById('course-category-tabs');
  const track = document.getElementById('carousel-track');
  if (!track || !categoryContainer) return;

  // 1. Render Category Filter Tabs
  categoryContainer.innerHTML = '';
  const cats = ['all', 'Graphic Design', 'Web Development', 'Digital Marketing'];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    const isSelected = state.courseSelectedCategory === cat;
    btn.className = `px-5 py-2.5 rounded-full font-sans text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
      isSelected
        ? 'bg-primary text-white shadow-lg border border-primary'
        : 'bg-slate-50 text-slate-600 border border-slate-200/60 hover:bg-slate-100 hover:text-primary hover:border-slate-300'
    }`;
    btn.innerText = cat === 'all' ? 'All Courses' : cat;

    btn.addEventListener('click', () => {
      state.courseSelectedCategory = cat;
      renderHomeCoursesCarousel();
    });
    categoryContainer.appendChild(btn);
  });

  // 2. Filter courses
  const filtered = window.COURSES.filter(c => state.courseSelectedCategory === 'all' || c.category === state.courseSelectedCategory);

  if (filtered.length === 0) {
    track.innerHTML = '<p class="text-slate-500 text-center w-full py-8">No courses found matching this category.</p>';
    document.getElementById('carousel-dots').innerHTML = '';
    return;
  }

  // 3. Set cards per breakpoint
  let cardsToShow = 3;
  if (window.innerWidth < 640) cardsToShow = 1;
  else if (window.innerWidth < 1024) cardsToShow = 2;

  // 4. Multiply items to create infinite loop duplicate sets
  // We do [set1, set2, set3] where set2 is the active view
  const extended = [...filtered, ...filtered, ...filtered];
  state.carouselCurrentIndex = filtered.length; // start at middle copy

  track.innerHTML = '';
  extended.forEach((course, index) => {
    const cardWrap = document.createElement('div');
    cardWrap.className = 'flex-shrink-0 px-3 py-2';
    cardWrap.style.width = `${100 / cardsToShow}%`;

    const discountBadge = course.originalPrice > course.price
      ? `<span class="absolute top-3 right-3 bg-secondary px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-slate-950 rounded-md shadow-xs">${Math.round(((course.originalPrice - course.price)/course.originalPrice)*100)}% OFF</span>`
      : '';

    cardWrap.innerHTML = `
      <div class="group bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 card-shadow-hover flex flex-col h-full cursor-pointer transition-all duration-300">
        <!-- Image block -->
        <div class="relative aspect-video w-full overflow-hidden bg-slate-100">
          <img alt="${course.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" src="${course.image}" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
          <span class="absolute top-3 left-3 bg-primary/95 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">${course.label}</span>
          ${discountBadge}
        </div>

        <!-- Detail block -->
        <div class="p-6 flex flex-col flex-1 justify-between">
          <div>
            <span class="text-[10px] uppercase font-bold tracking-wider text-secondary block mb-1.5">${course.category}</span>
            <h3 class="font-display font-bold text-base text-slate-900 mb-3 group-hover:text-primary transition-colors line-clamp-2 min-h-[3rem] leading-snug">${course.title}</h3>
            <div class="flex items-center gap-1 text-xs font-semibold text-slate-500 mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100 w-fit">
              <svg class="w-3.5 h-3.5 text-[#fdbb14] fill-[#fdbb14]" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>${course.rating}</span>
              <span class="text-slate-400 font-normal">(${course.reviewCount} reviews)</span>
            </div>
            <p class="font-sans text-xs text-slate-500 leading-relaxed mb-6 line-clamp-2 min-h-[2.25rem]">${course.description}</p>
          </div>
          <div class="space-y-4 pt-4 border-t border-slate-100 mt-auto">
            <div class="flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-[10px] text-slate-400 line-through font-medium leading-none">৳${course.originalPrice.toLocaleString()}</span>
                <span class="text-lg font-black text-primary leading-tight mt-0.5">৳${course.price.toLocaleString()}</span>
              </div>
              <div class="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                <svg class="w-3.5 h-3.5 text-primary/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${course.duration}</span>
              </div>
            </div>
            <button class="view-details-btn w-full bg-primary hover:bg-primary-container text-white font-black text-[11.5px] uppercase tracking-wider py-3.5 rounded-full transition-all active:scale-95 duration-300 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer">
              View Details
            </button>
          </div>
        </div>
      </div>
    `;

    // Click card navigates to Course Detail SPA route
    cardWrap.querySelector('.group').addEventListener('click', (e) => {
      window.location.hash = `#course/${course.id}`;
    });
    cardWrap.querySelector('.view-details-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      window.location.hash = `#course/${course.id}`;
    });

    track.appendChild(cardWrap);
  });

  // Track transform
  updateCarouselPosition(false);

  // 5. Build dots
  const dotsContainer = document.getElementById('carousel-dots');
  dotsContainer.innerHTML = '';
  filtered.forEach((_, i) => {
    const dot = document.createElement('button');
    const normalizedIndex = getNormalizedCarouselIndex(filtered.length);
    dot.className = `rounded-full transition-all duration-300 cursor-pointer ${
      normalizedIndex === i ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
    }`;
    dot.addEventListener('click', () => {
      if (state.carouselIsTransitioning) return;
      state.carouselIsTransitioning = true;
      state.carouselCurrentIndex = filtered.length + i;
      updateCarouselPosition(true);
    });
    dotsContainer.appendChild(dot);
  });

  // Next/prev button triggers
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  // Clear previous listeners by replacing node
  const newPrev = prevBtn.cloneNode(true);
  const newNext = nextBtn.cloneNode(true);
  prevBtn.parentNode.replaceChild(newPrev, prevBtn);
  nextBtn.parentNode.replaceChild(newNext, nextBtn);

  newPrev.addEventListener('click', () => {
    if (state.carouselIsTransitioning) return;
    state.carouselIsTransitioning = true;
    state.carouselCurrentIndex--;
    updateCarouselPosition(true);
  });

  newNext.addEventListener('click', () => {
    if (state.carouselIsTransitioning) return;
    state.carouselIsTransitioning = true;
    state.carouselCurrentIndex++;
    updateCarouselPosition(true);
  });

  // Hook transitionend to loop boundaries
  track.addEventListener('transitionend', () => {
    const len = filtered.length;
    if (state.carouselCurrentIndex >= len * 2) {
      state.carouselCurrentIndex = len;
      updateCarouselPosition(false);
    } else if (state.carouselCurrentIndex < len) {
      state.carouselCurrentIndex = len * 2 - 1;
      updateCarouselPosition(false);
    }
    state.carouselIsTransitioning = false;

    // Update dots highlights
    const norm = getNormalizedCarouselIndex(len);
    dotsContainer.querySelectorAll('button').forEach((dot, idx) => {
      dot.className = `rounded-full transition-all duration-300 cursor-pointer ${
        norm === idx ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
      }`;
    });
  });

  // Breakpoints listener
  window.addEventListener('resize', () => {
    let reCount = 3;
    if (window.innerWidth < 640) reCount = 1;
    else if (window.innerWidth < 1024) reCount = 2;
    if (reCount !== cardsToShow) {
      renderHomeCoursesCarousel();
    }
  }, { passive: true });

  // 6. Touch/Drag Gesture Support
  setupCarouselDraggables(track, filtered.length, cardsToShow);
}

function getNormalizedCarouselIndex(length) {
  if (length === 0) return 0;
  return ((state.carouselCurrentIndex - length) % length + length) % length;
}

function updateCarouselPosition(animated = true) {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  let cardsToShow = 3;
  if (window.innerWidth < 640) cardsToShow = 1;
  else if (window.innerWidth < 1024) cardsToShow = 2;

  const percentage = state.carouselCurrentIndex * (100 / cardsToShow);
  track.style.transition = animated ? 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
  track.style.transform = `translateX(-${percentage}%)`;
}

function setupCarouselDraggables(track, itemLength, cardsToShow) {
  // Clear any existing listeners of track during rebuild
  const handleDragStart = (clientX) => {
    if (state.carouselIsTransitioning) return;
    state.carouselIsDragging = true;
    state.carouselDragStartX = clientX;
    state.carouselDragTrackX = -state.carouselCurrentIndex * (track.offsetWidth / cardsToShow);
    track.style.transition = 'none';
  };

  const handleDragMove = (clientX) => {
    if (!state.carouselIsDragging) return;
    const delta = clientX - state.carouselDragStartX;
    const currentTranslate = state.carouselDragTrackX + delta;
    track.style.transform = `translateX(${currentTranslate}px)`;
  };

  const handleDragEnd = (clientX) => {
    if (!state.carouselIsDragging) return;
    state.carouselIsDragging = false;
    const delta = clientX - state.carouselDragStartX;
    const threshold = track.offsetWidth / cardsToShow * 0.25; // slide if dragged 25% of card width

    state.carouselIsTransitioning = true;
    if (delta < -threshold) {
      state.carouselCurrentIndex++;
    } else if (delta > threshold) {
      state.carouselCurrentIndex--;
    }
    updateCarouselPosition(true);
  };

  // Touch triggers
  track.addEventListener('touchstart', (e) => handleDragStart(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchmove', (e) => handleDragMove(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchend', (e) => handleDragEnd(e.changedTouches[0].clientX), { passive: true });

  // Mouse drag triggers
  track.addEventListener('mousedown', (e) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (state.carouselIsDragging) handleDragMove(e.clientX);
  });
  window.addEventListener('mouseup', (e) => {
    if (state.carouselIsDragging) handleDragEnd(e.clientX);
  });
}

// ==========================================
// 7. EVENT HIGHLIGHTS GRID (HOME GALLERY)
// ==========================================
function renderGalleryHighlights() {
  const grid = document.getElementById('gallery-highlights-grid');
  if (!grid) return;

  grid.innerHTML = '';
  // Take top 3 events
  const featuredEvents = window.EVENTS_DATA.slice(0, 3);

  featuredEvents.forEach(event => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-3xl overflow-hidden border border-slate-200/75 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group';

    const videoBadge = event.videoAvailable
      ? `<span class="absolute top-4 right-4 bg-emerald-600 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs"><svg class="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>Video Highlights</span>`
      : '';

    card.innerHTML = `
      <!-- Image block -->
      <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
        <img src="${event.image}" alt="${event.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
        <span class="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xs text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">${event.category}</span>
        ${videoBadge}

        <!-- Desktop overlay trigger controllers -->
        <div class="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4 z-10">
          <button class="view-detail-btn px-5 py-2.5 bg-white text-slate-950 font-sans text-xs font-black uppercase tracking-wider rounded-lg shadow-sm hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            View Event Details
          </button>
          ${event.videoAvailable ? `<button class="watch-video-btn px-5 py-2.5 bg-transparent text-white border border-white/20 font-sans text-xs font-black uppercase tracking-wider rounded-lg hover:bg-white/10 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"><svg class="w-3 h-3 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>Watch Video</button>` : ''}
        </div>
      </div>

      <!-- Details body -->
      <div class="p-6 space-y-4 flex-grow flex flex-col justify-between">
        <div class="space-y-2.5 text-left">
          <div class="flex items-center gap-1.5 text-slate-400 font-sans text-xs font-semibold">
            <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>${event.date}</span>
            <span class="text-slate-300">•</span>
            <span class="text-slate-500 font-bold">${event.photoCount} photos</span>
          </div>
          <h4 class="title-trigger font-display font-black text-lg text-slate-900 hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug tracking-tight cursor-pointer">${event.title}</h4>
          <p class="font-sans text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">${event.summary}</p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <button class="share-btn text-slate-500 hover:text-primary font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors group">
            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-primary group-hover:scale-110 transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share Event
          </button>
          <button class="story-btn text-primary hover:text-primary-container font-sans text-xs font-black uppercase tracking-wider flex items-center gap-1 group/link cursor-pointer shrink-0">
            Learn Story
            <svg class="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    `;

    // Connect event detail binds
    card.querySelector('.view-detail-btn').addEventListener('click', () => openEventModal(event));
    card.querySelector('.title-trigger').addEventListener('click', () => openEventModal(event));
    card.querySelector('.story-btn').addEventListener('click', () => openEventModal(event));

    if (event.videoAvailable) {
      card.querySelector('.watch-video-btn').addEventListener('click', () => {
        openEventModal(event, true);
      });
    }

    card.querySelector('.share-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openShareModal(event);
    });

    grid.appendChild(card);
  });
}

// ==========================================
// 8. FULL COURSES CATALOGUE (PAGE)
// ==========================================
function renderCoursesCatalog() {
  const tabsContainer = document.getElementById('catalogue-category-tabs');
  const grid = document.getElementById('catalogue-courses-grid');
  const countBadge = document.getElementById('course-search-count');
  if (!grid || !tabsContainer) return;

  // 1. Render filter tabs
  tabsContainer.innerHTML = '';
  const cats = ['all', 'Graphic Design', 'Web Development', 'Digital Marketing'];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    const isSelected = state.courseSelectedCategory === cat;

    const count = cat === 'all' ? window.COURSES.length : window.COURSES.filter(c => c.category === cat).length;

    btn.className = `shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full font-sans text-xs font-black uppercase tracking-[0.15em] transition-all duration-200 border cursor-pointer ${
      isSelected
        ? 'bg-primary text-white border-primary shadow-md'
        : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:text-primary hover:bg-primary/5'
    }`;
    btn.innerHTML = `
      <span>${cat === 'all' ? 'All' : cat}</span>
      <span class="text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none ${
        isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'
      }">${count}</span>
    `;

    btn.addEventListener('click', () => {
      state.courseSelectedCategory = cat;
      renderCoursesCatalog();
    });
    tabsContainer.appendChild(btn);
  });

  // 2. Filter data
  const filtered = window.COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(state.courseSearchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(state.courseSearchQuery.toLowerCase());
    const matchesCategory = state.courseSelectedCategory === 'all' || course.category === state.courseSelectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Update counts badge
  countBadge.innerText = `${filtered.length} Course${filtered.length !== 1 ? 's' : ''}`;

  // 3. Render grid elements
  grid.innerHTML = '';
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="text-center py-24 bg-slate-50 rounded-2xl border border-slate-200/50 max-w-xl mx-auto col-span-full">
        <svg class="w-14 h-14 text-slate-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <h3 class="font-display font-bold text-xl text-primary mb-2">No Courses Found</h3>
        <p class="font-sans text-sm text-slate-500 mb-6 max-w-xs mx-auto">Try another search keyword or clear filters.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(course => {
    const isEnrolled = state.enrollments.some(e => e.courseId === course.id);
    const seatLabel = isEnrolled
      ? '<span class="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">Enrolled</span>'
      : '<span class="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">Seats Open</span>';

    const card = document.createElement('div');
    card.className = 'group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(0,32,104,0.06)] transition-all duration-300 hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(0,32,104,0.12)] cursor-pointer';

    card.innerHTML = `
      <div class="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <img src="${course.image}" alt="${course.title}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div class="absolute left-3 top-3 flex flex-wrap gap-2">
          <span class="rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] bg-secondary-container/90 text-slate-950">${course.label}</span>
        </div>

        ${course.originalPrice > course.price ? `<div class="absolute right-3 top-3 rounded-full border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-900 shadow-sm">${Math.round(((course.originalPrice - course.price)/course.originalPrice)*100)}% OFF</div>` : ''}

        <div class="absolute inset-0 flex items-center justify-center bg-slate-950/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div class="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
            <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Explore Syllabus
          </div>
        </div>
      </div>

      <div class="flex flex-1 flex-col p-5 sm:p-6 text-left justify-between">
        <div>
          <div class="mb-3">
            <span class="text-[10px] font-black uppercase tracking-[0.24em] text-primary/80">${course.category}</span>
            <h3 class="mt-2 font-display text-lg font-black leading-snug text-slate-900 transition-colors duration-200 group-hover:text-primary line-clamp-2 min-h-[3rem]">${course.title}</h3>
          </div>
          <p class="font-sans text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2 min-h-[2.5rem]">${course.description}</p>
        </div>

        <div class="mt-4 pt-4 border-t border-slate-100 space-y-4">
          <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
              <svg class="w-3.5 h-3.5 text-[#fdbb14] fill-[#fdbb14]" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span class="font-bold text-slate-700">${course.rating}</span>
              <span>(${course.reviewCount})</span>
            </div>
            <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
              <svg class="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${course.duration}</span>
            </div>
            ${seatLabel}
          </div>

          <div class="flex items-end justify-between">
            <div>
              <div class="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Starting from</div>
              <div class="mt-1 flex items-baseline gap-2">
                <span class="text-[10px] text-slate-400 line-through">৳${course.originalPrice.toLocaleString()}</span>
                <span class="text-lg font-black text-primary">৳${course.price.toLocaleString()}</span>
              </div>
            </div>
            <button class="details-cta px-5 py-2.5 bg-primary hover:bg-primary-container text-white text-[11px] font-black uppercase tracking-[0.16em] rounded-full transition-all active:scale-95 duration-200">
              View Details
            </button>
          </div>
        </div>
      </div>
    `;

    // Click triggers
    card.addEventListener('click', () => {
      window.location.hash = `#course/${course.id}`;
    });
    card.querySelector('.details-cta').addEventListener('click', (e) => {
      e.stopPropagation();
      window.location.hash = `#course/${course.id}`;
    });

    grid.appendChild(card);
  });
}

// ==========================================
// 9. COURSE DETAIL PAGE STATE & RENDERING
// ==========================================
function renderCourseDetailPage(courseId) {
  const detailPanel = document.getElementById('course-detail-viewport');
  if (!detailPanel) return;

  const course = window.COURSES.find(c => c.id === courseId);
  if (!course) {
    detailPanel.innerHTML = '<p class="text-slate-500 p-8 text-center">Course not found.</p>';
    return;
  }

  detailPanel.classList.remove('hidden');
  detailPanel.style.display = 'block';

  // Get dynamic tools list
  const tools = getToolsList(course.category);
  const isEnrolled = state.enrollments.some(e => e.courseId === courseId);

  const discountPercent = course.originalPrice > course.price
    ? `${Math.round(((course.originalPrice - course.price)/course.originalPrice)*100)}%`
    : '50%';

  detailPanel.innerHTML = `
    <!-- Top banner & info -->
    <div class="border-b border-slate-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div class="space-y-3 text-left">
        <button id="detail-back-btn" class="inline-flex items-center gap-2 text-slate-600 hover:text-primary font-sans text-xs font-bold uppercase tracking-widest bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-all cursor-pointer">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back to Catalogue
        </button>
        <h2 class="font-display font-black text-2xl sm:text-3xl text-primary tracking-tight leading-tight">${course.title}</h2>
        <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500">
          <div class="flex items-center gap-1">
            <svg class="w-4 h-4 text-[#fdbb14] fill-[#fdbb14]" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span class="font-bold text-slate-900">${course.rating}</span>
            <span>(${course.reviewCount} Ratings)</span>
          </div>
          <div class="flex items-center gap-1 font-semibold">
            <svg class="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>${course.duration}</span>
          </div>
        </div>
      </div>

      <!-- Detail seat status & CTA action -->
      <div class="flex items-center gap-4 shrink-0">
        <div class="text-right hidden sm:block">
          <span class="text-[10px] font-bold text-slate-400 block uppercase">Admission Fee</span>
          <span class="text-xl font-black text-primary">৳${course.price.toLocaleString()} BDT</span>
        </div>
        <button id="detail-enroll-btn" class="px-6 py-3 bg-[#fdbb14] hover:bg-[#e0a410] text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-md transition-all active:scale-95 cursor-pointer">
          ${isEnrolled ? 'Already Enrolled' : 'Secure Seat Now'}
        </button>
      </div>
    </div>

    <!-- Multi column info grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">

      <!-- Left Main Body Column -->
      <div class="lg:col-span-8 space-y-10">

        <!-- About Course -->
        <div class="space-y-4 text-left">
          <h3 class="font-display font-black text-xl text-primary tracking-tight">Course Scope & Objectives</h3>
          <p class="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">${course.description}</p>
        </div>

        <!-- SYLLABUS PDF DOCUMENT VIEWER -->
        <div class="p-4 sm:p-6 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-6">
          <div class="border-b border-slate-200/80 pb-4 text-left">
            <h3 class="font-display font-black text-xl text-primary flex items-center gap-2">
              <svg class="w-6 h-6 text-[#fdbb14]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              Syllabus PDF Document Viewer
            </h3>
            <p class="font-sans text-xs text-slate-500 mt-1 font-semibold">Interact with the official digital curriculum document directly on your screen.</p>
          </div>

          <!-- Document Canvas frame -->
          <div class="border border-slate-200 rounded-xl overflow-hidden bg-slate-900 shadow-xs">
            <!-- Toolbar -->
            <div class="bg-slate-800 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-slate-900">
              <div class="flex items-center gap-3">
                <span class="bg-secondary-container text-slate-950 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs">PDF</span>
                <span class="font-mono text-xs text-slate-300 truncate tracking-wide">${course.title.replace(/\s+/g, '_')}_Official_Syllabus.pdf</span>
              </div>
              <div class="flex items-center gap-4">
                <div class="flex items-center gap-2 font-mono text-xs">
                  <button id="pdf-prev-page" class="p-1 rounded hover:bg-slate-700 text-slate-300 transition-colors"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg></button>
                  <span>Page <span id="pdf-current-num">1</span> of 2</span>
                  <button id="pdf-next-page" class="p-1 rounded hover:bg-slate-700 text-slate-300 transition-colors"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></button>
                </div>
                <div class="hidden sm:flex items-center gap-2 font-mono text-xs border-l border-slate-700 pl-4">
                  <button id="pdf-zoom-out" class="p-1 rounded hover:bg-slate-700 text-slate-300 transition-colors"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
                  <span id="pdf-zoom-percent">100%</span>
                  <button id="pdf-zoom-in" class="p-1 rounded hover:bg-slate-700 text-slate-300 transition-colors"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
                </div>
              </div>
            </div>

            <!-- Canvas Paper Area -->
            <div class="bg-slate-100 p-4 sm:p-6 overflow-x-auto flex justify-center min-h-[400px]">
              <div id="pdf-paper-sheet" class="bg-white border border-slate-200 shadow-md p-8 font-sans select-none relative transition-all duration-300 flex flex-col justify-between" style="width: 100%; max-width: 580px; min-height: 600px;">
                <!-- Filled dynamically by syncPdfViewer() -->
              </div>
            </div>
          </div>
        </div>

        <!-- Master Tools -->
        <div class="space-y-4 text-left">
          <h3 class="font-display font-black text-xl text-primary tracking-tight">Technologies & Frameworks You'll Master</h3>
          <div class="flex flex-wrap gap-2.5">
            ${tools.map(tool => `
              <span class="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-2 shadow-3xs">
                <span class="h-2 w-2 rounded-full bg-[#fdbb14]"></span>
                ${tool}
              </span>
            `).join('')}
          </div>
        </div>

      </div>

      <!-- Right Admissions Column -->
      <div class="lg:col-span-4 space-y-6">

        <!-- seat pricing card -->
        <div class="bg-primary text-white p-6 rounded-2xl shadow-xs space-y-4 text-left">
          <span class="bg-[#fdbb14] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded inline-block uppercase">Limited seats</span>
          <h4 class="font-display font-bold text-lg text-white">Admissions Open BDT</h4>
          <p class="text-xs text-white/85 leading-relaxed">Securing your booking on WhatsApp ensures immediate seat lock-in and counseling guidance options.</p>
          <div class="border-t border-white/10 pt-4 flex items-baseline justify-between">
            <span class="text-xs font-semibold text-white/70">One-Time Fee:</span>
            <span class="text-2xl font-black text-[#fdbb14]">৳${course.price.toLocaleString()}</span>
          </div>
        </div>

        <!-- Admissions WhatsApp Trigger button -->
        <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-5 text-left">
          <div class="space-y-1">
            <h4 class="font-display font-bold text-base text-primary">Chat Admissions Hotline</h4>
            <p class="font-sans text-xs text-slate-500 leading-relaxed font-semibold">Reserve your batch slots directly with our counselor officers on WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/8801234567890?text=${encodeURIComponent(`Hi Admissions Counselor! I want to secure my admission booking slot for the professional course: "${course.title}". Please guide me with seat processes.`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-md transition-all active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer text-center"
          >
            <svg class="w-5 h-5 fill-white text-[#25D366]" viewBox="0 0 24 24"><path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.764.456 3.48 1.332 5.004L2 22l5.124-1.344c1.464.792 3.108 1.212 4.884 1.212 5.532 0 10.012-4.48 10.012-10.012C22.02 6.48 17.54 2 12.012 2zm4.812 14.196c-.216.612-1.26 1.188-1.74 1.26-.432.072-.996.12-2.904-.636-2.436-.972-3.996-3.444-4.116-3.6-1.128-1.5-2.004-3.216-2.004-5.064 0-1.848.96-2.76 1.308-3.12.3-.3.66-.456.96-.456.24 0 .444.012.636.024.192.012.444-.072.7.408.264.492.9 2.22.984 2.388.084.168.132.36.024.552-.108.204-.156.3-.324.504-.156.192-.336.432-.48.576-.168.156-.348.324-.144.624.192.3 1.056 1.74 2.268 2.82 1.56 1.38 2.868 1.812 3.276 2.016.408.204.648.18.888-.096.24-.276 1.02-1.188 1.296-1.608.264-.42.54-.348.912-.216.372.132 2.364 1.116 2.772 1.32.408.204.684.3.78.468.108.168.108.972-.108 1.584z" /></svg>
            Contact on WhatsApp
          </a>
        </div>

      </div>

    </div>
  `;

  // Dynamic back binds
  document.getElementById('detail-back-btn').addEventListener('click', () => {
    window.location.hash = '#courses';
  });

  // Dynamic Enrollment binds
  const enrollBtn = document.getElementById('detail-enroll-btn');
  enrollBtn.addEventListener('click', () => {
    if (isEnrolled) return;

    const newEnroll = {
      courseId: course.id,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      status: 'active'
    };
    state.enrollments.push(newEnroll);
    saveEnrollments();

    // Show Toast portal notice
    showToast(`Congratulations! You have successfully enrolled in "${course.title}". Our admissions team will connect with you shortly!`);

    // Refresh page structures
    renderCourseDetailPage(courseId);
  });

  // Dynamic PDF selectors
  state.pdfPage = 1;
  state.pdfZoom = 100;
  syncPdfViewer(course);

  document.getElementById('pdf-prev-page').addEventListener('click', () => {
    if (state.pdfPage > 1) {
      state.pdfPage--;
      syncPdfViewer(course);
    }
  });
  document.getElementById('pdf-next-page').addEventListener('click', () => {
    if (state.pdfPage < 2) {
      state.pdfPage++;
      syncPdfViewer(course);
    }
  });
  document.getElementById('pdf-zoom-out').addEventListener('click', () => {
    if (state.pdfZoom > 80) {
      state.pdfZoom -= 10;
      syncPdfViewer(course);
    }
  });
  document.getElementById('pdf-zoom-in').addEventListener('click', () => {
    if (state.pdfZoom < 130) {
      state.pdfZoom += 10;
      syncPdfViewer(course);
    }
  });
}

function syncPdfViewer(course) {
  const sheet = document.getElementById('pdf-paper-sheet');
  const pageNum = document.getElementById('pdf-current-num');
  const zoomPercent = document.getElementById('pdf-zoom-percent');

  if (!sheet) return;

  pageNum.innerText = state.pdfPage;
  zoomPercent.innerText = `${state.pdfZoom}%`;

  sheet.style.maxWidth = `${580 * (state.pdfZoom / 100)}px`;
  sheet.style.minHeight = `${600 * (state.pdfZoom / 100)}px`;
  sheet.style.fontSize = `${13 * (state.pdfZoom / 100)}px`;

  const headerHtml = `
    <div class="flex items-center justify-between border-b-2 border-primary/10 pb-4 mb-6" style="font-size: ${10 * (state.pdfZoom / 100)}px">
      <div class="text-left">
        <span class="font-display font-black tracking-wider text-primary block" style="font-size: ${11 * (state.pdfZoom / 100)}px">DREAM IT COMPUTER ACADEMY</span>
        <span class="uppercase font-bold tracking-widest text-slate-400 block mt-0.5">Professional Training Syllabus</span>
      </div>
      <div class="text-right font-mono text-slate-400">DocRef: SYL-2026.01</div>
    </div>
  `;

  const footerHtml = `
    <div class="border-t border-slate-100 pt-3 mt-6 flex items-center justify-between font-mono text-slate-400" style="font-size: ${9 * (state.pdfZoom / 100)}px">
      <div>© ${new Date().getFullYear()} Professional Syllabus. All rights reserved.</div>
      <div>Page ${state.pdfPage} of 2</div>
    </div>
  `;

  if (state.pdfPage === 1) {
    sheet.innerHTML = `
      ${headerHtml}
      <div class="space-y-6 flex-1 text-left">
        <div class="text-center space-y-2">
          <span class="inline-block bg-primary/5 text-primary font-bold uppercase tracking-widest px-3 py-1 rounded-sm border border-primary/10" style="font-size: ${10 * (state.pdfZoom / 100)}px">Official Curriculum Guide</span>
          <h3 class="font-display font-black text-xl text-primary leading-tight uppercase tracking-tight" style="font-size: ${18 * (state.pdfZoom / 100)}px">${course.title}</h3>
        </div>

        <div class="grid grid-cols-2 gap-4 border-y border-slate-100 py-3 font-mono" style="font-size: ${11 * (state.pdfZoom / 100)}px">
          <div class="text-left">
            <span class="text-slate-400 block uppercase font-bold" style="font-size: ${9 * (state.pdfZoom / 100)}px">Course Length</span>
            <span class="text-primary font-bold">${course.duration}</span>
          </div>
          <div class="text-left">
            <span class="text-slate-400 block uppercase font-bold" style="font-size: ${9 * (state.pdfZoom / 100)}px">Certification</span>
            <span class="text-primary font-bold">Verifiable Qualification</span>
          </div>
        </div>

        <div class="space-y-3 text-left">
          <h4 class="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1" style="font-size: ${13 * (state.pdfZoom / 100)}px">1. Objectives & Scope</h4>
          <p class="text-slate-600 leading-relaxed" style="font-size: ${11 * (state.pdfZoom / 100)}px">${course.description}</p>
        </div>

        <div class="space-y-3 text-left">
          <h4 class="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1" style="font-size: ${13 * (state.pdfZoom / 100)}px">2. Candidate Success Metrics</h4>
          <div class="grid grid-cols-1 gap-2 text-slate-600" style="font-size: ${11 * (state.pdfZoom / 100)}px">
            <div class="flex items-start gap-2">
              <span class="text-secondary font-bold">✓</span>
              <span>10+ Full Production commercial layouts and live platform apps.</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="text-secondary font-bold">✓</span>
              <span>Complete freelancing preparation including custom mock marketplace tests.</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="text-secondary font-bold">✓</span>
              <span>Direct integration with our active local software placement board.</span>
            </div>
          </div>
        </div>
      </div>
      ${footerHtml}
    `;
  } else {
    sheet.innerHTML = `
      ${headerHtml}
      <div class="space-y-6 flex-1 text-left">
        <div class="space-y-3">
          <h4 class="font-display font-bold text-sm text-primary uppercase tracking-wider border-b border-slate-100 pb-1 text-center" style="font-size: ${13 * (state.pdfZoom / 100)}px">3. Detailed Course Syllabus Modules</h4>
          <p class="text-slate-500 leading-relaxed italic text-center pb-2" style="font-size: ${10 * (state.pdfZoom / 100)}px">Academic breakdown with class modules, laboratory assignments, and practical reviews.</p>

          <div class="space-y-3 text-slate-700">
            ${course.syllabus.map((syllabusItem, idx) => `
              <div class="bg-slate-50 border border-slate-100 rounded-lg p-3 text-left" style="font-size: ${11 * (state.pdfZoom / 100)}px">
                <div class="flex items-center gap-2 mb-1">
                  <span class="bg-primary text-white font-mono font-extrabold px-1.5 py-0.5 rounded-sm shrink-0" style="font-size: ${8 * (state.pdfZoom / 100)}px">MODULE ${idx + 1}</span>
                  <span class="font-display font-bold text-xs text-primary leading-tight" style="font-size: ${12 * (state.pdfZoom / 100)}px">${syllabusItem}</span>
                </div>
                <p class="text-slate-500 pl-2 border-l border-primary/20 leading-relaxed" style="font-size: ${10 * (state.pdfZoom / 100)}px">Covers conceptual foundations with intensive, hands-on lab projects and live mentor evaluation standards.</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      ${footerHtml}
    `;
  }
}

function getToolsList(category) {
  switch (category) {
    case 'Graphic Design':
      return ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Figma', 'After Effects', 'Premiere Pro'];
    case 'Web Development':
      return ['HTML5 & CSS3', 'Tailwind CSS', 'React.js', 'Node.js & Express', 'MongoDB', 'Git & GitHub', 'PostgreSQL', 'Vercel'];
    case 'Digital Marketing':
      return ['Google Analytics 4', 'Meta Ads Manager', 'Ahrefs', 'Google Search Console', 'MailChimp', 'Canva Pro', 'WordPress SEO'];
    default:
      return ['Figma', 'Slack', 'GitHub', 'Trello'];
  }
}

// ==========================================
// 10. FULL EVENTS CATALOGUE (PAGE)
// ==========================================
function renderEventsCatalog() {
  const tabsContainer = document.getElementById('event-category-tabs');
  const grid = document.getElementById('events-grid-viewport');
  const countBadge = document.getElementById('event-search-count');
  const paginationBar = document.getElementById('events-pagination-bar');
  if (!grid || !tabsContainer || !paginationBar) return;

  // 1. Render filter tabs
  tabsContainer.innerHTML = '';
  window.CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    const isSelected = state.eventSelectedCategory.toLowerCase() === cat.toLowerCase();
    const count = cat === 'All Events' ? window.EVENTS_DATA.length : window.EVENTS_DATA.filter(e => e.category.toLowerCase() === cat.toLowerCase()).length;

    btn.className = `group shrink-0 rounded-full border px-4 py-2.5 font-sans text-xs sm:text-sm font-bold tracking-wide transition-all active:scale-95 cursor-pointer flex items-center gap-2 ${
      isSelected
        ? 'border-primary bg-primary text-white shadow-md hover:bg-primary/95'
        : 'border-slate-200/60 bg-slate-50 text-slate-600 hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
    }`;
    btn.innerHTML = `
      <span>${cat}</span>
      <span class="inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
        isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-500 group-hover:bg-slate-300/60'
      }">${count}</span>
    `;

    btn.addEventListener('click', () => {
      state.eventSelectedCategory = cat;
      state.eventCurrentPage = 1;
      state.eventHasPaginated = false;
      state.eventPaginationMode = 'loadmore';
      renderEventsCatalog();
    });
    tabsContainer.appendChild(btn);
  });

  // 2. Filter data
  const filtered = window.EVENTS_DATA.filter(event => {
    const matchesCategory = state.eventSelectedCategory === 'All Events' ||
      event.category.toLowerCase() === state.eventSelectedCategory.toLowerCase();

    const matchesSearch = event.title.toLowerCase().includes(state.eventSearchQuery.toLowerCase()) ||
      event.summary.toLowerCase().includes(state.eventSearchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(state.eventSearchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  countBadge.innerText = `${filtered.length} Event${filtered.length !== 1 ? 's' : ''}`;

  // 3. Re-calculate pagination
  const EVENTS_PER_PAGE = 6;
  const totalPages = Math.ceil(filtered.length / EVENTS_PER_PAGE);

  const visibleEvents = !state.eventHasPaginated
    ? filtered.slice(0, EVENTS_PER_PAGE)
    : state.eventPaginationMode === 'loadmore'
      ? filtered.slice(0, state.eventCurrentPage * EVENTS_PER_PAGE)
      : filtered.slice((state.eventCurrentPage - 1) * EVENTS_PER_PAGE, state.eventCurrentPage * EVENTS_PER_PAGE);

  // 4. Render Grid
  grid.innerHTML = '';
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="text-center py-20 bg-white rounded-3xl border border-slate-200/60 shadow-xs max-w-md mx-auto col-span-full space-y-4">
        <svg class="w-12 h-12 text-slate-300 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <div class="space-y-1">
          <h5 class="font-display font-bold text-slate-900 text-base">No Matching Events</h5>
          <p class="font-sans text-xs text-slate-500 leading-relaxed">Try another search keyword or filters.</p>
        </div>
      </div>
    `;
    paginationBar.innerHTML = '';
    return;
  }

  visibleEvents.forEach(event => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-3xl overflow-hidden border border-slate-200/75 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group';

    const videoBadge = event.videoAvailable
      ? `<span class="absolute top-4 right-4 bg-emerald-600 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs"><svg class="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>Featured video</span>`
      : `<span class="absolute top-4 right-4 bg-slate-950/80 text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">Gallery ready</span>`;

    card.innerHTML = `
      <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
        <img src="${event.image}" alt="${event.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
        <span class="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xs text-white font-sans text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">${event.category}</span>
        ${videoBadge}
        <span class="absolute right-3 bottom-3 rounded-full border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-900 shadow-sm">${event.photoCount} photos</span>

        <div class="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4 z-10">
          <button class="view-detail-btn px-5 py-2.5 bg-white text-slate-950 font-sans text-xs font-black uppercase tracking-wider rounded-lg shadow-sm hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            View Event Details
          </button>
        </div>
      </div>

      <div class="p-6 space-y-4 flex-grow flex flex-col justify-between text-left">
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
              <svg class="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>${event.date}</span>
            </div>
            <div class="flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1.5">
              <svg class="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${event.location}</span>
            </div>
          </div>
          <h4 class="title-trigger font-display font-black text-lg text-slate-900 hover:text-primary transition-colors leading-snug tracking-tight cursor-pointer">${event.title}</h4>
          <p class="font-sans text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">${event.summary}</p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <button class="share-btn text-slate-500 hover:text-primary font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors group">
            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-primary group-hover:scale-110 transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share
          </button>
          <button class="story-btn text-primary hover:text-primary-container font-sans text-xs font-black uppercase tracking-wider flex items-center gap-1 group/link cursor-pointer shrink-0">
            Explore story
            <svg class="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    `;

    // Click details triggers
    card.querySelector('.view-detail-btn').addEventListener('click', () => openEventModal(event));
    card.querySelector('.title-trigger').addEventListener('click', () => openEventModal(event));
    card.querySelector('.story-btn').addEventListener('click', () => openEventModal(event));
    card.querySelector('.share-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openShareModal(event);
    });

    grid.appendChild(card);
  });

  // 5. Render dynamic pagination indicators / buttons
  paginationBar.innerHTML = '';

  if (!state.eventHasPaginated && filtered.length > EVENTS_PER_PAGE) {
    // Show Load More layout
    const percent = (visibleEvents.length / filtered.length) * 100;
    paginationBar.innerHTML = `
      <div class="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div class="bg-primary h-full rounded-full transition-all duration-500" style="width: ${percent}%"></div>
      </div>
      <p class="font-sans text-xs text-slate-400">Showing ${visibleEvents.length} of ${filtered.length} events</p>
      <button id="event-load-more-btn" class="flex items-center gap-2.5 bg-primary hover:bg-primary-container text-white font-black text-xs uppercase tracking-[0.18em] px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 mt-1 cursor-pointer">
        <span>Load More Events</span>
        <span class="bg-white/25 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">+</span>
      </button>
    `;

    document.getElementById('event-load-more-btn').addEventListener('click', () => {
      state.eventHasPaginated = true;
      state.eventPaginationMode = 'loadmore';
      state.eventCurrentPage = 2;
      renderEventsCatalog();
    });
  } else if (state.eventHasPaginated && totalPages > 1) {
    // Show standard Page Indexing buttons
    const percent = (state.eventCurrentPage / totalPages) * 100;
    const pageRange = getPageRangeIndices(state.eventCurrentPage, totalPages);

    let pageButtonsHtml = `
      <button id="pdf-page-prev" ${state.eventCurrentPage === 1 ? 'disabled' : ''} class="flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-sans text-xs font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary hover:bg-primary/5 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 shadow-xs cursor-pointer">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        <span>Prev</span>
      </button>
    `;

    pageRange.forEach(page => {
      if (page === '…') {
        pageButtonsHtml += `<span class="w-9 h-9 flex items-center justify-center text-slate-400 text-sm font-bold">…</span>`;
      } else {
        const isCurrent = state.eventCurrentPage === page;
        pageButtonsHtml += `
          <button data-page-num="${page}" class="page-num-btn w-9 h-9 rounded-xl font-sans text-sm font-black transition-all duration-200 border cursor-pointer ${
            isCurrent ? 'bg-primary text-white border-primary shadow-md scale-110' : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:text-primary hover:bg-primary/5'
          }">${page}</button>
        `;
      }
    });

    pageButtonsHtml += `
      <button id="pdf-page-next" ${state.eventCurrentPage === totalPages ? 'disabled' : ''} class="flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-sans text-xs font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary hover:bg-primary/5 disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 shadow-xs cursor-pointer">
        <span>Next</span>
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    `;

    paginationBar.innerHTML = `
      <div class="w-full max-w-xs bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div class="bg-primary h-full rounded-full transition-all duration-500" style="width: ${percent}%"></div>
      </div>
      <div class="flex items-center gap-1.5 flex-wrap justify-center mt-2">
        ${pageButtonsHtml}
      </div>
      <p class="font-sans text-xs text-slate-400 mt-2">Page ${state.eventCurrentPage} of ${totalPages} · ${filtered.length} events total</p>
    `;

    // Connect page change triggers
    document.getElementById('pdf-page-prev').addEventListener('click', () => {
      if (state.eventCurrentPage > 1) {
        changeEventPage(state.eventCurrentPage - 1);
      }
    });
    document.getElementById('pdf-page-next').addEventListener('click', () => {
      if (state.eventCurrentPage < totalPages) {
        changeEventPage(state.eventCurrentPage + 1);
      }
    });
    paginationBar.querySelectorAll('.page-num-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = parseInt(btn.getAttribute('data-page-num'), 10);
        changeEventPage(page);
      });
    });
  }
}

function changeEventPage(pageNum) {
  state.eventCurrentPage = pageNum;
  state.eventPaginationMode = 'paginate';
  state.eventHasPaginated = true;
  renderEventsCatalog();

  // Smooth scroll back to events top section
  document.getElementById('events-grid-viewport').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getPageRangeIndices(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '…', total];
  if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '…', current - 1, current, current + 1, '…', total];
}

// ==========================================
// 11. IMMERSIVE EVENT MODAL & LIGHTBOXES
// ==========================================
function openEventModal(event, playVideoDirectly = false) {
  const modal = document.getElementById('event-detail-modal');
  const card = document.getElementById('event-modal-card');
  if (!modal || !card) return;

  state.activePhotoEvent = event;
  state.activePhotoIndex = null;
  document.body.style.overflow = 'hidden'; // lock scroll

  const videoSection = event.videoAvailable
    ? `
      <div class="space-y-4 text-left">
        <h4 class="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2 flex items-center gap-2">
          <svg class="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="22" y2="7"/><line x1="2" y1="17" x2="22" y2="17"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/></svg>
          Live Event Broadcast & Recap
        </h4>

        <div class="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800 shadow-sm group">
          <div id="video-preview-overlay" class="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 bg-slate-950/70 ${playVideoDirectly ? 'hidden' : ''}">
            <button id="modal-play-video-btn" class="w-16 h-16 rounded-full bg-[#fdbb14] hover:bg-[#e0a410] text-slate-950 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 duration-300 cursor-pointer">
              <svg class="w-6 h-6 fill-slate-950 ml-1" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </button>
            <p class="font-sans text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Play 2-Minute Highlight Broadcast</p>
          </div>

          <div id="video-frame-container" class="w-full h-full">
            ${playVideoDirectly
              ? `<iframe src="${event.videoUrl}?autoplay=1" title="Recap Video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full border-0 absolute inset-0"></iframe>`
              : `<img src="${event.image}" alt="Video cover" class="w-full h-full object-cover opacity-40 absolute inset-0" />`
            }
          </div>
        </div>
      </div>
    `
    : '';

  card.innerHTML = `
    <!-- Close button -->
    <button id="close-event-modal-btn" class="absolute top-4 right-4 z-40 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 border border-slate-200 shadow-sm cursor-pointer">
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="overflow-y-auto max-h-[85vh]">
      <!-- Banner -->
      <div class="relative aspect-[21/9] min-h-[220px] bg-slate-950">
        <img src="${event.image}" alt="${event.title}" class="w-full h-full object-cover opacity-60" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6 space-y-2 text-left">
          <span class="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-sans text-[10px] font-black uppercase tracking-widest">${event.category}</span>
          <h3 class="font-display font-black text-xl sm:text-2xl md:text-3xl text-white tracking-tight leading-tight max-w-3xl">${event.title}</h3>
        </div>
      </div>

      <!-- Quick specs -->
      <div class="bg-white border-b border-slate-200/50 px-6 sm:px-8 py-4 flex flex-wrap items-center gap-4 text-xs font-sans text-slate-600 font-medium text-left">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>Date: <strong class="text-slate-900">${event.date}</strong></span>
        </div>
      </div>

      <!-- Story details -->
      <div class="p-6 sm:p-8 md:p-10 max-w-4xl mx-auto w-full space-y-10">
        <div class="space-y-3 text-left">
          <h4 class="font-display font-black text-lg sm:text-xl text-slate-900 border-b border-slate-200/60 pb-2">Event Summary & Highlights</h4>
          <p class="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">${event.story}</p>
        </div>

        ${videoSection}

        <!-- Gallery photos list -->
        <div class="space-y-4 text-left">
          <div class="flex justify-between items-center border-b border-slate-200/60 pb-2">
            <h4 class="font-display font-black text-lg sm:text-xl text-slate-900">Event Photo Album</h4>
            <span class="font-sans text-xs text-slate-400 font-bold uppercase tracking-wider">${event.galleryPhotos.length} Snapshots</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            ${event.galleryPhotos.map((photo, index) => `
              <div data-photo-idx="${index}" class="photo-thumbnail relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200/40 shadow-3xs cursor-pointer group hover:border-primary/40">
                <img src="${photo}" alt="Gallery photo ${index + 1}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                <div class="absolute inset-0 bg-slate-950/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Close buttons -->
        <div class="pt-8 border-t border-slate-200/50 flex justify-center">
          <button id="modal-close-bottom" class="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all active:scale-95 cursor-pointer shadow-md">Close Details</button>
        </div>
      </div>
    </div>
  `;

  // Attach dynamic triggers inside modal template
  modal.style.display = 'flex';
  document.getElementById('close-event-modal-btn').addEventListener('click', closeEventModal);
  document.getElementById('modal-close-bottom').addEventListener('click', closeEventModal);

  if (event.videoAvailable) {
    const playBtn = document.getElementById('modal-play-video-btn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        document.getElementById('video-preview-overlay').classList.add('hidden');
        document.getElementById('video-frame-container').innerHTML = `
          <iframe src="${event.videoUrl}?autoplay=1" title="Recap Video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full border-0 absolute inset-0"></iframe>
        `;
      });
    }
  }

  // Thumbnails click triggers for Lightbox
  card.querySelectorAll('.photo-thumbnail').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.getAttribute('data-photo-idx'), 10);
      openLightbox(event, idx);
    });
  });
}

function closeEventModal() {
  document.getElementById('event-detail-modal').style.display = 'none';
  document.body.style.overflow = ''; // unlock scroll
}

function openLightbox(event, index) {
  state.activePhotoEvent = event;
  state.activePhotoIndex = index;

  const lightbox = document.getElementById('lightbox-viewer');
  lightbox.style.display = 'flex';

  syncLightbox();
}

function closeLightbox() {
  document.getElementById('lightbox-viewer').style.display = 'none';
}

function navigateLightbox(dir) {
  if (state.activePhotoEvent === null || state.activePhotoIndex === null) return;
  const len = state.activePhotoEvent.galleryPhotos.length;
  state.activePhotoIndex = (state.activePhotoIndex + dir + len) % len;
  syncLightbox();
}

function syncLightbox() {
  const photo = state.activePhotoEvent.galleryPhotos[state.activePhotoIndex];
  document.getElementById('lightbox-img').src = photo;
  document.getElementById('lightbox-counter').innerText = `Photo ${state.activePhotoIndex + 1} of ${state.activePhotoEvent.galleryPhotos.length}`;
  document.getElementById('lightbox-caption').innerText = `${state.activePhotoEvent.title} — Live Moment Snapshot`;
}

// ==========================================
// 12. DIRECT DIRECT SHARE DIALOGS
// ==========================================
function openShareModal(event) {
  const modal = document.getElementById('share-modal');
  const card = document.getElementById('direct-share-card');
  if (!modal || !card) return;

  const url = window.location.origin || 'https://dreamit.com';
  const shareText = `🌟 Check out this incredible event at Dream IT Academy Naogaon: "${event.title}" on ${event.date}!\n\nView beautiful photo galleries and highlights here:\n${url}?event=${event.id}`;

  card.innerHTML = `
    <!-- Header -->
    <div class="p-6 border-b border-slate-100 flex items-center justify-between">
      <div class="space-y-1 text-left">
        <span class="text-[10px] text-primary font-black uppercase tracking-wider block">Share Event Spotlight</span>
        <h3 class="font-display font-black text-xl text-slate-900 tracking-tight">Spread the Word</h3>
      </div>
      <button id="close-share-modal-btn" class="bg-slate-100 hover:bg-slate-200 text-slate-700 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>

    <!-- Preview -->
    <div class="p-6 bg-slate-50 border-b border-slate-100 space-y-4">
      <p class="font-sans text-[11px] font-black uppercase tracking-widest text-slate-400 text-left">Share Card Preview</p>
      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex gap-4 p-4 text-left">
        <div class="w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100">
          <img src="${event.image}" alt="${event.title}" class="w-full h-full object-cover" />
        </div>
        <div class="space-y-1.5 min-w-0 flex-1">
          <span class="bg-secondary-container text-slate-950 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm inline-block">${event.category}</span>
          <h4 class="font-display font-black text-sm text-slate-900 truncate tracking-tight">${event.title}</h4>
          <p class="font-sans text-[11px] text-slate-500 font-medium">${event.date} • ${event.location}</p>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="p-6 space-y-5 text-left">
      <div class="space-y-2">
        <label class="font-sans text-xs font-bold text-slate-600 block">Invitation Message</label>
        <div class="relative">
          <textarea readonly class="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 font-sans font-medium h-24 focus:outline-none resize-none">${shareText}</textarea>
          <button id="copy-message-btn" class="absolute bottom-3 right-3 bg-primary hover:bg-primary-container text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span id="copy-btn-label">Copy Message</span>
          </button>
        </div>
      </div>

      <div class="space-y-3">
        <p class="font-sans text-xs font-bold text-slate-600">Quick Share Platforms</p>
        <div class="grid grid-cols-2 gap-3">
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url + '?event=' + event.id)}" target="_blank" rel="noopener noreferrer" class="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-center">
            <svg class="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            Facebook Feed
          </a>
          <a href="https://m.me/dreamit" target="_blank" rel="noopener noreferrer" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-center">
            <svg class="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.14 2 11.2c0 2.9 1.4 5.5 3.7 7.1.2.1.3.4.3.7l-.3 2.1c0 .2.2.4.4.3l2.4-1.3c.2-.1.4-.1.6 0 1 .4 2.1.6 3.3.6 5.5 0 10-4.1 10-9.2C22 6.14 17.5 2 12 2zm1 11.5l-2.5-2.7-4.8 2.7 5.3-5.6 2.5 2.7 4.8-2.7-5.3 5.6z" /></svg>
            Messenger Chat
          </a>
        </div>
      </div>
    </div>

    <!-- Footer info -->
    <div class="p-4 bg-slate-50 border-t border-slate-100 text-center">
      <p class="font-sans text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Dream IT Academy • Building Dynamic Talents</p>
    </div>
  `;

  modal.style.display = 'flex';
  document.getElementById('close-share-modal-btn').addEventListener('click', closeShareModal);

  // Copy button action
  const copyBtn = document.getElementById('copy-message-btn');
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(shareText).then(() => {
      document.getElementById('copy-btn-label').innerText = 'Copied!';
      copyBtn.classList.remove('bg-primary');
      copyBtn.classList.add('bg-emerald-600');

      setTimeout(() => {
        document.getElementById('copy-btn-label').innerText = 'Copy Message';
        copyBtn.classList.remove('bg-emerald-600');
        copyBtn.classList.add('bg-primary');
      }, 2000);
    });
  });
}

function closeShareModal() {
  document.getElementById('share-modal').style.display = 'none';
}

// ==========================================
// 13. SPECIAL PROMO DEADLINE TIMER (WIDGET)
// ==========================================
function startDiscountTimer() {
  const timerLabel = document.getElementById('countdown-timer');
  if (!timerLabel) return;

  const timer = setInterval(() => {
    if (state.timeLeft.seconds > 0) {
      state.timeLeft.seconds--;
    } else if (state.timeLeft.minutes > 0) {
      state.timeLeft.minutes--;
      state.timeLeft.seconds = 59;
    } else if (state.timeLeft.hours > 0) {
      state.timeLeft.hours--;
      state.timeLeft.minutes = 59;
      state.timeLeft.seconds = 59;
    } else {
      clearInterval(timer);
    }

    const h = String(state.timeLeft.hours).padStart(2, '0');
    const m = String(state.timeLeft.minutes).padStart(2, '0');
    const s = String(state.timeLeft.seconds).padStart(2, '0');
    timerLabel.innerText = `${h}:${m}:${s}`;
  }, 1000);
}

// ==========================================
// 14. TOAST ALERTS NOTIFICATIONS
// ==========================================
function showToast(message) {
  const toast = document.getElementById('toast-portal');
  const msgLabel = document.getElementById('toast-message');
  if (!toast || !msgLabel) return;

  msgLabel.innerText = message;
  toast.classList.remove('hidden');
  toast.style.display = 'block';

  // Autohide after 5 seconds
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.style.display = 'none';
  }, 5000);
}

// ==========================================
// EXECUTION ENTRY POINT
// ==========================================
document.addEventListener('DOMContentLoaded', init);
