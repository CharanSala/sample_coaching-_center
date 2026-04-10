import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const facultyMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "Head of AI & Machine Learning",
    bio: "Former AI Research Lead at Google. PhD in Computer Vision from Stanford University.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Marcus Rodriguez",
    role: "Senior Full-Stack Mentor",
    bio: "10+ years at Netflix and Amazon scaling microservices. Open source contributor.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Emily Watson",
    role: "VP of UI/UX Design",
    bio: "Award-winning product designer. Previously designed experiences for Apple and Stripe.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "James Khumalo",
    role: "Lead DevOps Instructor",
    bio: "AWS Certified Solutions Architect. Built cloud infrastructure for multiple unicorn startups.",
    img: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400"
  }
];

const Faculty = () => {
  return (
    <section id="faculty" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">Our Mentors</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Learn from Industry Experts</h3>
          <p className="text-lg text-slate-600">Our faculty aren't just teachers; they are seasoned tech professionals from the world's leading companies.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyMembers.map((member, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-3">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-sm font-semibold text-brand-600 mb-4">{member.role}</p>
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
