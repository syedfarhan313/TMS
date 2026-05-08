import React, { Children, Component } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Clock,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Shield } from 'lucide-react';
export function FeesPolicy() {
  return (
    <PolicyLayout
      title="Fees Policy">
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          
          <div className="bg-primary-50 w-14 h-14 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
            <Calendar size={28} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Due Date</h3>
          <p className="text-slate-600 text-lg">
            All school fees must be paid by the{' '}
            <strong className="text-slate-900">5th of every month</strong>.
            Parents are requested to ensure timely payment to avoid late fines.
          </p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          
          <div className="bg-accent-50 w-14 h-14 rounded-2xl flex items-center justify-center text-accent-600 mb-6">
            <AlertCircle size={28} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Late Fines</h3>
          <ul className="space-y-4 text-slate-600 text-lg">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent-400" />
              After 15th:{' '}
              <strong className="text-slate-900">Rs. 50 fine</strong>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              After 20th:{' '}
              <strong className="text-slate-900">Rs. 100 fine</strong>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.2
        }}
        className="bg-red-50 p-8 rounded-3xl border border-red-100 flex items-start gap-6">
        
        <div className="text-red-500 mt-1">
          <AlertTriangle size={32} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-red-900 mb-2">
            Strict Action on Non-Payment
          </h3>
          <p className="text-red-800 text-lg">
            If fees remain unpaid for <strong>3 consecutive months</strong>, the
            student's name will be struck off the school rolls. Re-admission
            will be subject to clearance of all dues and a re-admission fee.
          </p>
        </div>
      </motion.div>
    </PolicyLayout>);

}
export function LeavePolicy() {
  return (
    <PolicyLayout
      title="Leave Policy">
      
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-8">
          Leave Application Requirements
        </h3>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {[
          {
            icon: FileText,
            text: 'Written application is mandatory'
          },
          {
            icon: AlertCircle,
            text: 'Must include valid reason'
          },
          {
            icon: CheckCircle2,
            text: 'Must be signed by parents'
          }].
          map((item, i) =>
          <div
            key={i}
            className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-100">
            
              <item.icon size={32} className="mx-auto text-primary-600 mb-4" />
              <p className="font-medium text-slate-700">{item.text}</p>
            </div>
          )}
        </div>

        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex items-start gap-4">
          <AlertTriangle className="text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-amber-900 mb-2">
              Extended Absence Warning
            </h4>
            <p className="text-amber-800">
              Absence of more than <strong>6 consecutive days</strong> without
              prior written notice and approval may result in the student's
              removal from the school registry.
            </p>
          </div>
        </div>
      </div>
    </PolicyLayout>);

}
export function Rules() {
  return (
    <PolicyLayout
      title="School Rules">
      
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{
            opacity: 0,
            x: -20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="bg-primary-100 text-primary-700 p-2 rounded-xl">
              <CheckCircle2 size={24} />
            </span>
            Student Rules
          </h3>
          <ul className="space-y-4">
            {[
            'Wear complete and neat school uniform daily.',
            'No late entry is permitted. Be punctual.',
            'Maintain strict discipline in classrooms and corridors.',
            'Bring all required books and stationery.',
            'Keep the school premises clean.'].
            map((rule, i) =>
            <li
              key={i}
              className="flex items-start gap-3 text-slate-600 text-lg">
              
                <span className="text-primary-500 mt-1">•</span> {rule}
              </li>
            )}
          </ul>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="bg-accent-100 text-accent-700 p-2 rounded-xl">
              <Shield size={24} />
            </span>
            Discipline Rules
          </h3>
          <ul className="space-y-4">
            {[
            'Show utmost respect to all teachers and staff.',
            'Follow all school rules and regulations strictly.',
            'Inform the school immediately in case of absence.',
            'Use of abusive language or bullying is strictly prohibited.',
            'Damage to school property will result in heavy fines.'].
            map((rule, i) =>
            <li
              key={i}
              className="flex items-start gap-3 text-slate-600 text-lg">
              
                <span className="text-accent-500 mt-1">•</span> {rule}
              </li>
            )}
          </ul>
        </motion.div>
      </div>
    </PolicyLayout>);

}
export function Parents() {
  return (
    <PolicyLayout
      title="Parent Instructions">
      
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-2xl text-slate-700 font-serif italic mb-8 leading-relaxed">
            "Children learn from home. Good habits lead to success, and time is
            valuable. Let us work together to shape their future."
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-lg mb-3">
              Daily Routine
            </h4>
            <p className="text-slate-600">
              Ensure your child sleeps early and wakes up on time. Check their
              diary daily and help them organize their bag according to the
              timetable.
            </p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-lg mb-3">
              Communication
            </h4>
            <p className="text-slate-600">
              Attend all Parent-Teacher Meetings (PTMs). Respond promptly to
              school notices and maintain open communication with teachers.
            </p>
          </div>
        </div>

        <div className="bg-primary-900 text-white p-8 rounded-2xl text-center">
          <h3 className="text-xl font-bold text-accent-400 mb-2 uppercase tracking-widest">
            Important Note
          </h3>
          <p className="text-2xl font-serif italic">
            👉 Cleanliness is half of faith
          </p>
          <p className="mt-4 text-primary-200">
            Please ensure your child comes to school neat, clean, and in proper
            uniform.
          </p>
        </div>
      </div>
    </PolicyLayout>);

}
// Helper Layout Component for Policy Pages
function PolicyLayout({
  children,
  title,
}: {children: React.ReactNode;title: string;}) {
  return (
    <div className="pt-10 pb-24 bg-slate-50 min-h-screen">
      <div className="bg-primary-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-4xl md:text-5xl font-bold mb-4">
            
            {title}
          </motion.h1>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">{children}</div>
    </div>);

}
