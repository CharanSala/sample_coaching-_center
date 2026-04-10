import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-400 tracking-wide uppercase mb-3">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Visit Us or Drop a Message</h3>
          <p className="text-lg text-slate-400">Our campus is located in the heart of the tech district. Come for a tour or reach out online.</p>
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
                    <div className="font-semibold text-lg">Campus Address</div>
                    <div className="text-slate-400 mt-1">123 Innovation Drive, Tech Park<br/>San Francisco, CA 94105</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Phone className="text-blue-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Phone</div>
                    <div className="text-slate-400 mt-1">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Mail className="text-pink-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Email</div>
                    <div className="text-slate-400 mt-1">admissions@techforge.edu</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl"><Clock className="text-green-400 w-6 h-6" /></div>
                  <div>
                    <div className="font-semibold text-lg">Working Hours</div>
                    <div className="text-slate-400 mt-1">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 10:00 AM - 2:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/15551234567" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between p-6 bg-gradient-to-r from-green-500 to-green-600 rounded-3xl shadow-xl shadow-green-500/20 hover:scale-[1.02] transition-transform duration-300"
            >
              <div>
                <h4 className="font-bold text-xl mb-1">Chat on WhatsApp</h4>
                <p className="text-green-50 font-medium">Get instant answers from our advisors.</p>
              </div>
              <div className="bg-white p-3 rounded-full">
                <MessageCircle className="text-green-600 w-8 h-8" />
              </div>
            </a>
          </div>

          {/* Map Integration */}
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-2 h-full min-h-[400px] shadow-xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.50764020443903!3d37.75781499660171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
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
