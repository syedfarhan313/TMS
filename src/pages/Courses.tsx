import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  Calculator,
  Globe,
  FlaskConical,
  Monitor } from
'lucide-react';
const levels = [
{
  title: 'Primary Section',
  grades: 'Class 1 to 5',
  desc: 'Building strong foundational skills in literacy, numeracy, and basic sciences.',
  color: 'bg-emerald-50 border-emerald-100 text-emerald-900'
},
{
  title: 'Middle Section',
  grades: 'Class 6 to 8',
  desc: 'Developing critical thinking and introducing specialized subjects.',
  color: 'bg-blue-50 border-blue-100 text-blue-900'
},
{
  title: 'Matriculation',
  grades: 'Class 9 & 10',
  desc: 'Board preparation with focus on Science and Computer Science groups.',
  color: 'bg-purple-50 border-purple-100 text-purple-900'
}];

const subjects = [
{
  name: 'English',
  icon: BookOpen
},
{
  name: 'Urdu',
  icon: BookOpen
},
{
  name: 'Mathematics',
  icon: Calculator
},
{
  name: 'Science',
  icon: FlaskConical
},
{
  name: 'Islamiyat',
  icon: Globe
},
{
  name: 'Pak Studies',
  icon: Globe
},
{
  name: 'Computer',
  icon: Monitor
},
{
  name: 'Social Studies',
  icon: Globe
}];

export function Courses() {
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
            
            Courses & Classes
          </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">
            Academic Levels
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {levels.map((level, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}
              className={`p-8 rounded-3xl border ${level.color}`}>
              
                <GraduationCap size={32} className="mb-6 opacity-80" />
                <h3 className="text-2xl font-bold mb-2">{level.title}</h3>
                <p className="font-medium mb-4 opacity-80">{level.grades}</p>
                <p className="opacity-90 leading-relaxed">{level.desc}</p>
              </motion.div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">
            Core Subjects
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map((subject, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.05
              }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow group">
              
                <div className="bg-slate-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center text-primary-600 mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <subject.icon size={28} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">
                  {subject.name}
                </h3>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}
