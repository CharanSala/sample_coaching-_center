import React from 'react';
import { Layout, Server, Database, BrainCircuit, Globe, Palette } from 'lucide-react';

const programs = [
  {
    icon: <Layout className="w-8 h-8 text-brand-500" />,
    title: "Full-Stack Web Development",
    description: "Master MERN stack. Build scalable web applications from scratch, design REST APIs, and deploy cloud solutions.",
    duration: "24 Weeks",
    level: "Beginner to Advanced",
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-blue-500" />,
    title: "AI & Machine Learning",
    description: "Dive deep into Python, Neural Networks, NLP, and Computer Vision. Build real-world AI models.",
    duration: "32 Weeks",
    level: "Intermediate",
  },
  {
    icon: <Database className="w-8 h-8 text-purple-500" />,
    title: "Data Science & Analytics",
    description: "Learn Python, SQL, Pandas, Tableau. Turn raw data into actionable business insights.",
    duration: "20 Weeks",
    level: "Beginner to Intermediate",
  },
  {
    icon: <Server className="w-8 h-8 text-orange-500" />,
    title: "Cloud & DevOps Engineering",
    description: "Master AWS, Docker, Kubernetes, and CI/CD pipelines. Automate infrastructure and scaling.",
    duration: "16 Weeks",
    level: "Intermediate to Advanced",
  },
  {
    icon: <Globe className="w-8 h-8 text-indigo-500" />,
    title: "Cyber Security & Ethical Hacking",
    description: "Learn network security, penetration testing, and cryptography. Protect modern digital assets.",
    duration: "24 Weeks",
    level: "Beginner to Advanced",
  },
  {
    icon: <Palette className="w-8 h-8 text-pink-500" />,
    title: "UI/UX & Frontend Architecture",
    description: "Master React, Vue, advanced CSS, and design systems. Create pixel-perfect, accessible user interfaces.",
    duration: "16 Weeks",
    level: "Beginner",
  }
];

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">Our Offerings</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Structured Programs for Real-World Success</h3>
          <p className="text-lg text-slate-600">Choose from our industry-vetted curriculum designed by top engineers from leading tech companies.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-brand-500/10 hover:border-brand-100 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 border border-slate-100 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {program.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{program.title}</h4>
              <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
                {program.description}
              </p>
              
              <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mt-auto pt-4 border-t border-slate-200 group-hover:border-slate-100">
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-300"></div> {program.duration}</span>
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-300"></div> {program.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
