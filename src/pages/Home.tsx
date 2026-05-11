import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import muhammadCampusImage from '../../image/Screenshot 2026-05-08 005242.png';
import ayeshaCampusImage from '../../image/Screenshot 2026-05-08 010858.png';
import baitulHuffazImage from '../../bait ul hifz/Screenshot 2026-05-08 010642.png';
import schoolBuildingImage from '../../image/Screenshot 2026-05-08 005242.png';
import { androidDownloadCard } from '../data/siteContent';
import {
  ArrowRight,
  BookOpen,
  Users,
  Shield,
  Award,
  MapPin,
  CheckCircle2,
  Download,
  Sparkles,
  Layers3,
  Bot } from
'lucide-react';
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
}
const stats = [
{
  label: 'Students',
  value: '700+'
},
{
  label: 'Teachers',
  value: '40+'
},
{
  label: 'Campuses',
  value: '3'
},
{
  label: 'Years of Excellence',
  value: '28+'
}];

const features = [
{
  icon: BookOpen,
  title: 'Quality Education',
  desc: 'Comprehensive curriculum from Primary to Matric.'
},
{
  icon: Shield,
  title: 'Moral Values',
  desc: 'Focus on discipline, character building, and ethics.'
},
{
  icon: Users,
  title: 'Expert Faculty',
  desc: 'Dedicated and experienced teaching staff.'
},
{
  icon: Award,
  title: 'Proven Results',
  desc: 'Consistent academic excellence since 1996.'
}];

export function Home() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleDownloadApp = async () => {
    const prompt = deferredPrompt;
    if (prompt) {
      prompt.prompt();
      await prompt.userChoice;
      setDeferredPrompt(null);
      setCanInstall(false);
      return;
    }

    const appUrl = `${window.location.origin}/portal`;
    const launcherHtml = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${appUrl}" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tordher Model School</title>
  </head>
  <body>
    <p>Opening Tordher Model School...</p>
    <p>If this does not redirect, visit ${appUrl} manually.</p>
  </body>
</html>`;

    const blob = new Blob([launcherHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'TMS-School-Launcher.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] pt-24 sm:pt-28 lg:pt-32 pb-12 flex items-start justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-green-900/70" />
        </div>

        <div className="relative z-10 w-full px-4 md:px-6 mt-2 sm:mt-4 lg:mt-6">
          <div className="text-center max-w-4xl mx-auto">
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
                duration: 0.6
              }}>
              
              <span className="inline-block py-1 px-3 rounded-full bg-accent-400/20 text-accent-300 border border-accent-400/30 text-sm font-bold tracking-wider uppercase mb-8">
                Established 1996
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-8 max-w-4xl mx-auto">
                Nurturing Minds, <br />
                <span className="text-accent-400">Shaping Character</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/admissions"
                  className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-colors flex items-center justify-center gap-2">
                  
                  Apply Now <ArrowRight size={20} />
                </Link>
                <Link
                  to="/portal"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-colors">
                  
                  Visit Portal
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-primary-800 text-white py-12 relative z-20 -mt-4 mx-4 md:mx-auto md:max-w-6xl rounded-3xl shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary-700/50">
            {stats.map((stat, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.1
              }}
              className={`text-center ${index % 2 !== 0 ? 'border-l border-primary-700/50 md:border-l-0' : 'border-l-0'} ${index > 0 ? 'md:border-l border-primary-700/50' : ''}`}>
              
                <div className="text-4xl md:text-5xl font-bold text-accent-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-200 font-medium uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{
                opacity: 0,
                x: -30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              className="lg:w-1/2">
              
              <div className="relative">
                <img
                  src={schoolBuildingImage}
                  alt="School Building"
                  className="rounded-3xl shadow-xl" />
                
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl max-w-xs hidden md:block">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="bg-accent-100 p-3 rounded-full text-accent-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <h4 className="font-bold text-slate-900">Aim</h4>
                  </div>
                  <p className="text-slate-600 text-sm">
                    Provide complete education and strong character.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: 30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              className="lg:w-1/2">
              
              <h2 className="text-sm font-bold text-primary-600 tracking-widest uppercase mb-3">
                About TMS
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                A Legacy of Excellence Since 1996
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Education plays a vital role in shaping the behavior and
                progress of a nation. At TMS, we are committed to nurturing
                students who are not only academically strong but morally
                upright, disciplined, and spiritually grounded.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our institution stands on the pillars of knowledge, character,
                and service to society. We believe that good habits lead to
                success, and children learn best when the school and home work
                together.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary-700 font-bold hover:text-primary-800 transition-colors group">
                
                Read Full Director's Message
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform" />
                
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary-600 tracking-widest uppercase mb-3">
              Why Choose Us
            </h2>
            <h3 className="text-4xl font-bold text-slate-900">
              Building the Foundation for Success
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.1
              }}
              className="bg-slate-50 p-8 rounded-3xl hover:shadow-lg transition-shadow border border-slate-100 group">
              
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center text-primary-600 shadow-sm mb-6 group-hover:scale-110 transition-transform group-hover:bg-primary-600 group-hover:text-white">
                  <feature.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Campuses Overview */}
      <section className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-900/20 rounded-l-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-accent-900/20 rounded-r-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-accent-400 tracking-widest uppercase mb-3">
                Our Network
              </h2>
              <h3 className="text-4xl font-bold text-white">
                Three Campuses, One Standard
              </h3>
            </div>
            <Link
              to="/campuses"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full font-medium transition-colors">
              
              View All Campuses <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
            {
              name: 'Muhammad Campus',
              desc: 'Main Campus – Since 1996',
              img: muhammadCampusImage
            },
            {
              name: 'Ayesha Siddiqua Campus',
              desc: 'Dedicated Girls Campus',
              img: ayeshaCampusImage
            },
            {
              name: 'Baitul Huffaz Campus',
              desc: 'Hifz & Islamic Studies',
              img: baitulHuffazImage
            }].
            map((campus, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.1
              }}
              className="group cursor-pointer">
              
                <div className="relative h-64 rounded-3xl overflow-hidden mb-6">
                  <img
                  src={campus.img}
                  alt={campus.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white/80 text-sm">
                    <MapPin size={16} /> Location details
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">
                  {campus.name}
                </h4>
                <p className="text-slate-400">{campus.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Direct Download Section */}
      <section className="py-16 md:py-24 bg-yellow-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.28),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(34,197,94,0.14),_transparent_35%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-6xl mx-auto rounded-[2rem] border border-yellow-200/60 bg-[#1d1b17] backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="border-b border-white/10 px-6 md:px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-gradient-to-r from-yellow-400/20 to-emerald-400/10">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-300 text-slate-950 text-xs font-black tracking-[0.22em] uppercase mb-3">
                  Direct Download
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Download the app files directly to your device
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {[androidDownloadCard].map((item) => (
                <div
                  key={item.title}
                  className={`lg:col-span-3 p-7 md:p-10 bg-gradient-to-br ${item.accent}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
                    <div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold mb-4 text-emerald-100 bg-emerald-500/20 border-emerald-300/20">
                        {item.badge}
                      </span>
                      <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        {item.title}
                      </h3>
                      <p className="text-slate-200 text-lg leading-relaxed max-w-2xl mb-8">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleDownloadApp}
                  className="px-6 py-3 rounded-full bg-emerald-300 text-emerald-950 font-black text-sm hover:opacity-90 transition-opacity shadow-lg">
                          {canInstall ? 'Install TMS App' : 'Download TMS App'}
                </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-accent-400 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Ready to Join TMS?
          </h2>
          <p className="text-xl text-slate-800 mb-10 max-w-2xl mx-auto">
            Admissions begin every year in April. Secure your child's future
            with quality education and moral guidance.
          </p>
          <Link
            to="/admissions"
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
            
            Admission Process
          </Link>
        </div>
      </section>
    </div>);

}
