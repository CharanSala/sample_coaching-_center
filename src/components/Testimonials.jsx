import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sai Krishna V.",
    role: "System Engineer at TCS",
    text: "The rigorous schedule at Sai Academy built my coding discipline. The daily lab sessions and mock interviews perfectly simulated what I faced during the TCS Digital hiring process. Highly recommend!",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Divya Reddy",
    role: "Frontend Developer at Wipro",
    text: "I joined the MERN stack batch directly after my B.Tech. The instructors helped me build real-time projects that made my resume stand out in the competitive Hyderabad job market.",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Karthik Naidu",
    role: "Cloud Associate at Amazon",
    text: "Coming from a civil engineering background, breaking into IT felt impossible. Sai Academy's step-by-step guidance and 24/7 lab access in Vizag gave me the confidence to secure an AWS role.",
    img: "https://randomuser.me/api/portraits/men/68.jpg"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">Alumni Success</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Our Placements Speak for Themselves</h3>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-brand-500">
                {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" className="w-6 h-6" />)}
              </div>
              <span className="text-2xl font-bold">4.9/5</span>
            </div>
            <p className="text-slate-600 font-medium">Over 5000+ Students Placed</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-200 hover:shadow-xl hover:shadow-brand-500/10 hover:border-brand-200 transition-all duration-300">
              <div className="flex text-brand-400 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" className="w-5 h-5" />)}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full ring-2 ring-brand-100" />
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-brand-600 font-medium">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
