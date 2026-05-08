import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
export function Contact() {
  return (
    <div className="pt-10 pb-16 md:pb-24">
      <div className="bg-primary-900 text-white py-16 md:py-20 mb-12 md:mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-4xl md:text-6xl font-bold mb-6">
            
            Contact Us
          </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Get in Touch
            </h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-4 rounded-2xl text-primary-700">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">
                    WhatsApp Number
                  </h3>
                  <a
                    href="https://wa.me/923149010049"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-600 hover:text-primary-700 transition-colors font-medium">
                    0314 9010049
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-4 rounded-2xl text-primary-700">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">
                    Email
                  </h3>
                  <a
                    href="mailto:TMSSCHOOL1979@gmail.com"
                    className="text-slate-600 hover:text-primary-700 transition-colors font-medium">
                    TMSSCHOOL1979@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                <div className="bg-primary-100 p-3 rounded-2xl text-primary-700">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    Google Maps
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Swabi, Khyber Pakhtunkhwa
                  </p>
                </div>
              </div>
              <div className="aspect-[16/10] w-full">
                <iframe
                  title="TMS School location"
                  src="https://www.google.com/maps?q=Swabi,%20Khyber%20Pakhtunkhwa&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Send us a Message
            </h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="John" />
                  
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="Doe" />
                  
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="john@example.com" />
                
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-white">
                  <option>General Inquiry</option>
                  <option>Admissions</option>
                  <option>Fees</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  placeholder="How can we help you?">
                </textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-700 hover:bg-primary-800 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>);

}
