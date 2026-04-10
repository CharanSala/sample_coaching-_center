import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative border-t-4 border-brand-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-400 tracking-wide uppercase mb-3">Admissions Open</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Visit Our Vizag Campus</h3>
          <p className="text-lg text-slate-400">Located in the heart of the educational district. Walk in for a free career counseling session today.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Info and WhatsApp */}
          <div className="space-y-8">
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-xl">
              <h4 className="text-2xl font-bold mb-6">Contact Information</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><MapPin className="text-brand-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Main Center</div>
                    <div className="text-slate-400 mt-1">4th Floor, Tech Hub Building,<br/>Dwaraka Nagar, Visakhapatnam, AP 530016</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Phone className="text-blue-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Phone Number</div>
                    <div className="text-slate-400 mt-1">+91 98765 43210<br/>+91 87654 32109</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Mail className="text-pink-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Email ID</div>
                    <div className="text-slate-400 mt-1">admissions@saiacademy.in</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Clock className="text-green-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Lab & Office Hours</div>
                    <div className="text-slate-400 mt-1">Mon - Sat: 8:00 AM - 8:00 PM<br/>Sunday: Labs Open, Office Closed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between p-6 bg-gradient-to-r from-green-500 to-green-600 rounded-3xl shadow-xl shadow-green-500/20 hover:scale-[1.02] transition-transform duration-300"
            >
              <div>
                <h4 className="font-bold text-xl mb-1">Chat on WhatsApp</h4>
                <p className="text-green-50 font-medium">Get course syllabus and fee details instantly.</p>
              </div>
              <div className="bg-white p-3 rounded-full">
                <MessageCircle className="text-green-600 w-8 h-8" />
              </div>
            </a>
          </div>

          {/* Map Integration */}
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-2 h-full min-h-[400px] shadow-xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15201.272097368625!2d83.30325995541991!3d17.72851179999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39433db9b39213%3A0x6bba847c2162a0ee!2sDwaraka%20Nagar%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              className="w-full h-full rounded-[1.25rem] border-0 grayscale invert opacity-80 mix-blend-screen" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Campus Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
