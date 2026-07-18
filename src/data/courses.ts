import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Professional Graphics Design',
    category: 'Graphic Design',
    label: 'DESIGN',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoGvNcJRji7tbs3laTjvKHwzCu-PUouv6Xf5ejGteEQzyLru2Gd3add41Q26hcAUnxElR_xA3oo4qK8Bkogb2W43YD3l5CrkEAAdngC2oynZWTf_rXdN1XNee_rfEGxHxv9JWgXCc5Qvo5s-I6zr32I_FutBiy3vYN7Hhy-EVKgHgrj_yRMvRo4qBz39XOth2vlWv3dC3MBpzojVK3ti0yBatuDTEjkvnFpUkacBoVeHAzxWEFBqxt88fI8DqeI3GzaDdR17ZETDyQ',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiiQekJt0ojeWC9xw5xcPfYkHSgfGkKLYFYvWfo860qhGcHgNNYgY9lE1RCjOZjnmj0RNgxjjih5c39q5cvSUQBCNIAFrwC9nkAGpslwq-_bSCAZ-AG3zUlMhWdyNM3tPa66emu-y-EaR3G8jGlLAnSOS6SoUyE8vc1nXr58LBEZiFGfj0z3NANbUvdfSfuTg9KJmMmpNlWqPXiFZsVC5oA45--toSmIlY8JiiYeyldHE50mFnP4aCdOVFNSmzgqRyxRa_XyKU0OVY',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApzJdScF9_h8iBJ4nBsUu5yxYBerQICH4Y4B3UlZh89HtAWZtxLw0ujoVf7yzuhPcCtyV8OChRrHI3u5EvPtpxhqwUg9aecHLayV3DtQBGK0Ma2O6nBq6oOn5ZzKL-Az41GRaMEXiN_oFBe5uhBrqUlfBm1NxEXf9dg2YqCOw6M4EGxCkM052pNgie8-PVoa2Ow4dgTeitWImEPdX8jhXYI5IaOQGO9e2Iq2FJY3bNtNmEEUtYpv-CAJfjgnVMknkki0rNL-V2bx3M',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoGvNcJRji7tbs3laTjvKHwzCu-PUouv6Xf5ejGteEQzyLru2Gd3add41Q26hcAUnxElR_xA3oo4qK8Bkogb2W43YD3l5CrkEAAdngC2oynZWTf_rXdN1XNee_rfEGxHxv9JWgXCc5Qvo5s-I6zr32I_FutBiy3vYN7Hhy-EVKgHgrj_yRMvRo4qBz39XOth2vlWv3dC3MBpzojVK3ti0yBatuDTEjkvnFpUkacBoVeHAzxWEFBqxt88fI8DqeI3GzaDdR17ZETDyQ',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiiQekJt0ojeWC9xw5xcPfYkHSgfGkKLYFYvWfo860qhGcHgNNYgY9lE1RCjOZjnmj0RNgxjjih5c39q5cvSUQBCNIAFrwC9nkAGpslwq-_bSCAZ-AG3zUlMhWdyNM3tPa66emu-y-EaR3G8jGlLAnSOS6SoUyE8vc1nXr58LBEZiFGfj0z3NANbUvdfSfuTg9KJmMmpNlWqPXiFZsVC5oA45--toSmIlY8JiiYeyldHE50mFnP4aCdOVFNSmzgqRyxRa_XyKU0OVY',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApzJdScF9_h8iBJ4nBsUu5yxYBerQICH4Y4B3UlZh89HtAWZtxLw0ujoVf7yzuhPcCtyV8OChRrHI3u5EvPtpxhqwUg9aecHLayV3DtQBGK0Ma2O6nBq6oOn5ZzKL-Az41GRaMEXiN_oFBe5uhBrqUlfBm1NxEXf9dg2YqCOw6M4EGxCkM052pNgie8-PVoa2Ow4dgTeitWImEPdX8jhXYI5IaOQGO9e2Iq2FJY3bNtNmEEUtYpv-CAJfjgnVMknkki0rNL-V2bx3M',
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
    image: 'https://images.unsplash.com/photo-1561070791-36c113006238?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1617791160536-598cf32026fb?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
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
    image: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&q=80&w=600',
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

export const TOPICS = [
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

export const PARTNERS = [
  { name: 'Fiverr', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACeFLzStWuFOdhiHdJcyElqGC3uWTLeNg7CdAN3UA6ZMJhxNVS_gqs7Qo8t-tpbjS_Nt-PePbrFLNX6SwBpTHvV1F7T7m-CZ47XNuM5w7xlZQRISWuuYezVaX_-bDY-gM9t1iML91X9N3kCAHl9w4cfNqqmKlfgYvJKle6m8Xy917Smse7L7WgrMV49hEdTjOCL3jqbC0pW6iQMNn5iatHu9AuO4dxnphz_GL1BV0jnG-xhovgmDdFU2TZUbBm_1czgYtOECRx2WFk' },
  { name: 'Toptal', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhKsejXLAO0cuiqrkyrn5CY2N_38VHyXWLt1zqGuR8rTdqvVHYOFHYt3qXgB9M6b8C3bAl8FdiINfevaj5F5ZSrUrczNK07ljoT6KzTlLA_xveX5sNrS-x3D8a7WNLXOQdM8IB6A3dZzaE4w5NOe0uECGeVq01p_3yk8xk_U4wb1bry83Dn6lZgJzOt7K57JZXeXLJQPv0yntcq6Qq9dS8MGGAFqrAyi0AHM0i1bDaUpacOAlaQ9G8GfBLeFOE15yB19pxi0rfWciV' },
  { name: '99designs', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8W7lkw33AkdThg7L_CcdZ4EqEcBP2dWIdifyusmLR3yXWWOKGLoljyqsn3HjBrUKOooRqwzJ36KS5S6QX6WU3FHX4Ff7YuRNyazB2y8RojNI8Ly_PMdempmS6gMvOrO4podh_gpJZZjDKOD8TWoRKugRbnIpcjXUjilzvRgp0xTEqS_F8ru3nI2Vbt6ZWIz80rB0BcVOx--hV9QXYRx6j4IPI3UXuB5Tr-AQNPgPDW-dlU87OmXYP4VTkaAq-4KD8jzYu4yd7xYg-' },
  { name: 'Upwork', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfNlj2xboGQMpsD5qDgIqdrdSzvrezIyisNBHM_Qfe8FIymmmF2FkxgKbL0Xjld_qG9YvMqs3muacKYS95pjgcAEwFUCmRWK1Gvdq5KNVjAUVTkp-PI_aR6zsDnBESlyU03yYmHod52NF1sW-lSeqwRhQV6kbSyFk8v_84P904xfueX2xI81I4F1oT7MLD7bFKgH_9zDm9Q6dbqTF1-TtdiI916VxWKLw1nmyY7Wi6VMGj2chwVPat9LysTjJMG-m9NDc8mtCu6T8T' },
  { name: 'Adobe Stock', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDezapqVMhg7xz47sp2lMi3onYB5wgJo7L_f-aJxs9yksLfk7OVefr32AZ-TKXje-MJWdS6fmkIXgD7hK8wH48JTTy76ysTUdHweL5ANEP64RvEs7YvX1ht-qfFHaywAwseKFSuNT0RKPGe8O8EdiI7LyDDfRbw2ze6FyU7LyjsY60qQhUNk6Bpav2BIcseK8C1qLtf4AYPx5H2eZZaKI20lLzEuUOarwSPqt2MIn5GnbRBhdxFcHuIeUcTg3NmcdK004IpBgd2OQlb' },
  { name: 'Freelancer', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ40ixtd2_0a7h3TEg3IPZ1FA53e-n_zHpVakCi7hQMQRY6PXQOkVNFHgZ_obyMGuziUlTwrJPtqg8MWqoTb9XKxxPQZHpNuMqinA3impUpGQaqg54vGVOoJJ1XqhAkOsvzUqJ6vPJ3VdtE0QxkZ1a_hLzHi92rkRR-4qwPqHU4UhHppZPAZ1pfr0-nmEuCe11pi_L_irJz9gd7QE-65c9rWyGkcZW87DhSf3yULkSZ2EIM3O1Ud6rnnhpRNRgt8L1Ai3Mi47f0F1Z' }
];

export const REVIEWS = [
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

export const GALLERY_MOMENTS = [
  {
    title: 'Classroom Life',
    subtitle: 'Learning the fundamentals',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA74OMQ6hQpi93vOUHRvk15E4uE_bL5O-cUkmW0kdvcBfNv4WSnGG--qDViVMli06CeyRDn2zZGao88YMQD6xF3kS_lNw5nypx0lanhMJ6SmjHjzEScgq9TnFVg3AAyL57h15GfWLDEa8DM353SMRgFjZReLVDogyZKdbuF1VrUYzJBKPXTrqzXZXDky2WQoju3yic8-F0cmJq24D9nNigF5ylCC2pM-oA5TMOWXcBqEK8CR4L4BBKRAFmEiUvmmg70y82_vU7NyDBo'
  },
  {
    title: 'Future Pros',
    subtitle: 'Welcoming our tech leaders',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvhe_JXSpAuL2rnQ0XFmxi12nEEyHVOPumG_-6Nwmd-izl4CQC2SPhqHa4osvYdjUU-bH5ZDC-99WgBW1CpjGft40kYVOEPiDr_rI3ZBT34eoAboInXKf0R_kUlIwRbqSBlh67kl6kjLHseOGvtZz0u2iZEiA-Qy0pqElSZj4zBp9Kkbc4oxCvoe40nxjqjJ5Ig599-cOHkuCX5ErhZzztJq2vQh3gymxwio10lgOIKxsVOWyVG5YmZctQlX8Y3gl91-WP-i_urUs3'
  },
  {
    title: 'Hands-on Training',
    subtitle: 'Working on real projects',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBttMO3ELWJs7RK9GMNiHjKgP5tK9ISucNVihZRx4vw9fHxmtRaKFk0m0laQdZQmw-ftiTrg-eErGYdARev0ccKzhTSRpppBDlHYvvl5JSSwJsNxerNCA_yKAj9QIUXdApnrUuKzZBH2E0FwyqrvVku7oI6JP9-REbk96nZP4q6w8Wf44LBgeU2sSZYQCEw9yz0xEoyFqWr1cC9En5yaeVTQR289fAApP-dZq99meXjSqINX9FL0aBblw22p9VRjcE1JLYheM27TtEz'
  },
  {
    title: 'Success Stories',
    subtitle: 'Building bright futures',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRf1vQKYdMKT3U8EyWWd2LYamSsOMNdgGAIqJ55VSqiPpz4FNFNSYX_r84lrWn0X2-JWxrrK6m4s97_gmJYsXRzQIRgg9ghgSZJmIBSNFAtFxfBhwdhi8EMtPjcrSmkOQlRX3H2CeV4Z4mzvbjosih5eDPG_z4KvQeAMjXUb7hI9c8ABx3LM5Y3YqrnASDLuqpfBMP3tFAjj2NjpjSdY8hBDj20oHhAAF1O0HmAM5J0bT1uNcjuNF_2Lyev5JQw9ph2Uu8mPo0hvp1'
  }
];

export const WHY_CHOOSE_US = [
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
