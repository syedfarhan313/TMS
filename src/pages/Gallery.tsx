import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Image as ImageIcon } from 'lucide-react';

import gallery1 from '../../image/WhatsApp Image 2026-05-08 at 10.25.32 AM.jpeg';
import gallery4 from '../../image/directer picture.png';
import gallery5 from '../../image/Screenshot 2026-05-08 010858.png';
import campus1 from '../../image/Screenshot 2026-05-08 005242.png';
import campus2 from '../../image/WhatsApp Image 2026-05-06 at 4.38.46 PM.jpeg';
import campus3 from '../../image/WhatsApp Image 2026-05-07 at 10.31.45 PM.jpeg';

const galleryItems = [
  { src: gallery1, title: 'Sir Abdur Rahman', subtitle: 'From 1998 - upto now' },
  { src: gallery4, title: 'Director Picture', subtitle: 'Leadership highlight' },
  { src: gallery5, title: 'School Gallery', subtitle: 'Events and activities' },
  { src: campus1, title: 'Muhammad Campus', subtitle: 'Main Campus - Since 1996' },
  { src: campus2, title: 'Ayesha Siddiqua Campus', subtitle: 'Dedicated Girls Campus' },
  { src: campus3, title: 'Baitul Hifz Campus', subtitle: 'Hifz & Islamic Studies' },
];

export function Gallery() {
  return (
    <div className="pt-10 pb-16 md:pb-24">
      <div className="bg-primary-900 text-white py-16 md:py-20 mb-12 md:mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-bold tracking-wider uppercase">
            <Camera size={16} />
            Gallery
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-4xl md:text-6xl font-bold">
            School Memories and Highlights
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-white/90 text-lg leading-relaxed">
            A small collection of campus moments, leadership photos, and school activities.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.title + index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm">
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute left-5 right-5 bottom-5 rounded-2xl bg-white/90 backdrop-blur px-4 py-3 shadow-lg">
                  <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                  <p className="text-sm text-slate-600">{item.subtitle}</p>
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </div>
  );
}
