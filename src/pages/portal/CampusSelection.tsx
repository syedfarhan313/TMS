import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2 } from 'lucide-react';
const campuses = [
{
  id: 'muhammad',
  name: 'Muhammad Campus',
  subtitle: 'Main Campus – Since 1996',
  color: 'from-emerald-600 to-emerald-800',
  icon: Building2
},
{
  id: 'ayesha',
  name: 'Ayesha Siddiqua Campus',
  subtitle: 'Girls Campus',
  color: 'from-blue-600 to-blue-800',
  icon: Building2
},
{
  id: 'baitul',
  name: 'Baitul Huffaz Campus',
  subtitle: 'Hifz & Islamic Studies',
  color: 'from-purple-600 to-purple-800',
  icon: Building2
}];

export function CampusSelection() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-garamond relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-primary-900 rounded-b-[100px] shadow-2xl" />

      <div className="relative z-10 w-full max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary-100 hover:text-white mb-8 transition-colors font-medium">
          
          <ArrowLeft size={20} /> Back to Website
        </Link>

        <div className="text-center mb-12">
          <motion.h1
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-4xl md:text-5xl font-bold text-white mb-4">
            
            Select Your Campus
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="text-xl text-primary-200">
            
            Choose your campus to access the portal
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {campuses.map((campus, index) =>
          <motion.div
            key={campus.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2 + index * 0.1
            }}>
            
              <Link to={`/portal/login/${campus.id}`} className="block group">
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 h-full flex flex-col items-center text-center">
                  <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${campus.color} flex items-center justify-center text-white mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                  
                    <campus.icon size={36} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    {campus.name}
                  </h2>
                  <p className="text-slate-500 font-medium">
                    {campus.subtitle}
                  </p>

                  <div className="mt-8 w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold group-hover:bg-primary-50 group-hover:text-primary-700 transition-colors">
                    Login to Portal
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </div>);

}