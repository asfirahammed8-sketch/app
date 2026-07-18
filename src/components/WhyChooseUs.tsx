import React from 'react';
import { Award, Users, BookOpen, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: 'Industry-Standard Curriculum',
      desc: 'Our courses are meticulously designed to align with current industry demands and freelancing platform requirements.'
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: 'Expert Mentorship',
      desc: 'Learn directly from successful freelancers and active IT professionals with years of hands-on industry experience.'
    },
    {
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      title: 'Practical Project-Based Learning',
      desc: 'Build a strong, professional-grade portfolio with real-world client projects during your training period.'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: 'Dedicated Placement Support',
      desc: 'Receive expert guidance on freelancing profiles (Upwork, Fiverr) and job application assistance.'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="why-choose-us" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="font-sans text-xs font-black uppercase tracking-widest text-secondary bg-secondary-container/10 px-4 py-2 rounded-full inline-block mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight mb-4">
            Why We Are Naogaon's Best IT Training & Freelancing Center
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white p-8 rounded-2xl border border-slate-100 card-shadow card-shadow-hover cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6 border border-primary/10">
                {feature.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-3 leading-snug">{feature.title}</h3>
              <p className="font-sans text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
