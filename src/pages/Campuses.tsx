import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, BookOpen, Star } from 'lucide-react';
import muhammadCampusImage from '../../image/Screenshot 2026-05-08 005242.png';
import baitulHuffazImage from '../../bait ul hifz/Screenshot 2026-05-08 010642.png';
const campuses = [
{
  id: 'muhammad',
  name: 'Muhammad Campus',
  subtitle: 'Main Campus',
  established: '1996',
  image: muhammadCampusImage,
  description:
  'Our founding campus, serving as the central hub for administrative and academic excellence. Equipped with modern science and computer labs.',
  facilities: [
  'Science Laboratories',
  'Computer Center',
  'Main Library',
  'Sports Ground',
  'Auditorium']

},
{
  id: 'ayesha',
  name: 'Ayesha Siddiqua Campus',
  subtitle: 'Girls Campus',
  established: '2005',
  image:
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  description:
  'A dedicated campus providing a secure and empowering environment for female students to excel in both academics and extracurricular activities.',
  facilities: [
  'Secure Environment',
  'Dedicated Transport',
  'Home Economics Lab',
  'Art Studio',
  'Indoor Sports']

},
{
  id: 'baitul',
  name: 'Baitul Huffaz Campus',
  subtitle: 'Hifz & Islamic Studies',
  established: '2012',
  image: baitulHuffazImage,
  description:
  'Specialized campus focusing on Hifz-e-Quran alongside formal education, ensuring a perfect balance of religious and worldly knowledge.',
  facilities: [
  'Hifz Classes',
  'Tajweed Experts',
  'Islamic Library',
  'Prayer Hall',
  'Regular Academics']

}];

export function Campuses() {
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
            
            Our Campuses
          </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-24">
          {campuses.map((campus, index) =>
          <motion.div
            key={campus.id}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
            
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                  src={campus.image}
                  alt={campus.name}
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" />
                
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-primary-800 shadow-sm">
                    Since {campus.established}
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="flex items-center gap-3 mb-4 text-accent-600 font-bold tracking-wider uppercase text-sm">
                  <Star size={18} /> {campus.subtitle}
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  {campus.name}
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {campus.description}
                </p>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-primary-600" /> Key
                    Facilities
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {campus.facilities.map((facility, i) =>
                  <li
                    key={i}
                    className="flex items-center gap-2 text-slate-600">
                    
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                        {facility}
                      </li>
                  )}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>);

}
