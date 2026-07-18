import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

export default function AboutUs() {
  return (
    <motion.section
      id="about-us"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="py-24 bg-slate-50 overflow-hidden relative"
    >
      {/* Subtle organic background blobs */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-secondary-container/5 rounded-full blur-3xl pointer-events-none translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left Column: Premium Text */}
          <div className="lg:col-span-7 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="space-y-4 flex flex-col items-center lg:items-start">

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 leading-tight tracking-tight">
                Empowering Your <br />
                <span className="text-primary bg-clip-text">Digital Future</span>
              </h2>

              <div className="space-y-4 font-sans text-xs xs:text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <p className="text-slate-700 font-medium text-sm sm:text-lg">
                  We are a leading IT training institute dedicated to transforming aspiring learners into highly skilled professionals.
                </p>
                <p>
                  Our mission is to bridge the gap between traditional education and dynamic industry demands by providing practical, hands-on training in the latest technologies.
                </p>
                <p>
                  With a team of expert mentors, state-of-the-art laboratory infrastructure, and a comprehensive, modern curriculum, we ensure our students are well-equipped to tackle real-world challenges. Whether you're looking to start a new career, upskill, or become a successful freelancer, we offer the guidance and resources you need to achieve your goals.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Custom Mock Window & Floating Badges */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Background Accent Frame */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-primary/10 to-transparent blur-xl pointer-events-none" />

            <div className="relative z-10 bg-white p-4 rounded-[2rem] shadow-xl border border-slate-100">

              {/* Image Frame with hover scale */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100">
                <img
                  alt="Dream IT Training Lab and Mentorship"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000 ease-out"
                  src={getOptimizedImageUrl("https://lh3.googleusercontent.com/aida-public/AB6AXuAbG-nTVLO703CxDpE6VFNXryqxLWLcaZ9PiE6KJxgROZOCqalMIBiplTlSs2m45rCbQZOnOJloxZrq0PaEfxiE1jFLM2uP1ujLZ7dIp1FMIUlz6NCQyWNAz-Xo7ZxLPQamDjUSWqxWM5zGhU3ULU6WgL8Hy8tYCTBtLVOuXBWbWue1BdARfl5KtU5CGdRUbv6ojV4Fccs821JG3FvGgSYzjVDN5lnjZozBfe7gRDs1vjKfp584yaVieiGPLatm2YQ6reeNWZ4wObsj", { width: 1000 })}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Custom Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>



            <div className="absolute -bottom-6 -left-6 hidden sm:flex bg-white text-slate-900 px-5 py-3.5 rounded-2xl shadow-lg items-center gap-3 border border-slate-100 z-20 animate-bounce-slow">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Award className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xs tracking-tight">Expert Mentorship</span>
            </div>

          </div>

        </div>
      </div>
    </motion.section>
  );
}
