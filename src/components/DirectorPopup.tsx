import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import directorImage from '../../image/directer picture.png';
export function DirectorPopup() {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('tms_director_seen');
    if (!hasSeenPopup) {
      // Small delay so it doesn't pop instantly on load
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);
  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('tms_director_seen', 'true');
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-6">
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={handleClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
        

          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          className="relative w-full max-w-3xl bg-white rounded-t-[1.75rem] sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[92vh] sm:max-h-[88vh]">
          
            <button
            onClick={handleClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-white/80 backdrop-blur p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors">
            
              <X size={20} />
            </button>

            <div className="md:w-2/5 h-48 sm:h-56 md:h-auto relative shrink-0">
              <img
              src={directorImage}
              alt="Director Zahoor-ul-Islam"
              className="absolute inset-0 w-full h-full object-cover" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent md:hidden" />
            </div>

            <div className="md:w-3/5 p-5 sm:p-6 md:p-10 flex flex-col justify-center bg-white relative overflow-y-auto">
              <div className="absolute top-0 left-0 w-full h-2 bg-accent-400" />

              <h3 className="text-sm font-bold text-primary-700 tracking-widest uppercase mb-2">
                Welcome to TMS
              </h3>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 leading-tight">
                Zahoor-ul-Islam
              </h2>
              <p className="text-slate-500 italic mb-4 sm:mb-6 text-sm sm:text-base">
                Geoscientist & Director
              </p>

              <div className="relative">
                <span className="absolute -top-4 -left-4 text-6xl text-primary-100 font-serif leading-none">
                  "
                </span>
                <p className="text-slate-700 leading-relaxed relative z-10 text-sm sm:text-base">
                  Education plays a vital role in shaping the behavior and
                  progress of a nation. At TMS, we are committed to nurturing
                  students who are not only academically strong but morally
                  upright, disciplined, and spiritually grounded.
                </p>
              </div>

              <div className="mt-6 sm:mt-8">
                <button
                onClick={handleClose}
                className="bg-primary-700 hover:bg-primary-800 text-white px-6 py-3 rounded-full font-medium transition-colors w-full sm:w-auto">
                
                  Continue to Website
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}
