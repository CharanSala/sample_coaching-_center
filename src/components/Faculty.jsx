import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const facultyMembers = [
  {
    name: "Dr. P. Venkateswara Rao",
    role: "Head of AI & Data Science",
    bio: "Former Technical Architect at TCS. PhD from NIT Warangal with 15+ years of teaching experience.",
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "K. Srinivas",
    role: "Senior Java Full-Stack Mentor",
    bio: "Ex-Infosys Lead Developer. Known for his rigorous core Java and Spring Boot training modules.",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "V. Lakshmi Prasanna",
    role: "Frontend Engineering Expert",
    bio: "UI/UX Architect with a decade of experience designing scalable applications for global fintech clients.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Ramesh Babu Reddy",
    role: "Lead DevOps & Cloud Instructor",
    bio: "AWS Certified DevOps Professional. Assisted over 5,000 students in transitioning to cloud roles.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  }
];

const Faculty = () => {
  return (
    <section id="faculty" className="py-24 bg-slate-50 relative border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">Our Core Strength</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Learn from Industry Veterans</h3>
          <p className="text-lg text-slate-600">Our faculty brings real-time IT sector experience straight into the classroom, preparing you for the realities of the Indian Tech Industry.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyMembers.map((member, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-3">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-sm font-bold text-brand-600 mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;
