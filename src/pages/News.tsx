import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Megaphone, Newspaper } from 'lucide-react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { getCampusFirestore } from '../lib/firebase';

type PublicNewsItem = {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
};

export function News() {
  const [publicNews, setPublicNews] = useState<PublicNewsItem[]>([]);

  useEffect(() => {
    const db = getCampusFirestore('muhammad');
    if (!db) return;
    const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setPublicNews(
        snapshot.docs.map((doc) => {
          const data = doc.data() as {
            title?: string;
            summary?: string;
            category?: string;
            date?: string;
            createdAt?: { toDate?: () => Date };
          };
          const createdAtDate = data.createdAt?.toDate?.();
          return {
            id: doc.id,
            title: data.title || 'Untitled',
            summary: data.summary || '',
            category: data.category || 'Academic',
            date: createdAtDate
              ? createdAtDate.toLocaleDateString('en-US', {
                  month: 'long',
                  day: '2-digit',
                  year: 'numeric',
                })
              : data.date || '',
          };
        })
      );
    });
  }, []);

  return (
    <div className="bg-slate-100">
      <section className="relative overflow-hidden bg-primary-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(74,222,128,0.18),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(251,191,36,0.12),_transparent_28%)]" />
        <div className="relative container mx-auto px-4 md:px-6 py-16 md:py-18">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs sm:text-sm font-bold tracking-wider uppercase">
              <Megaphone size={16} />
              School News
            </span>
            <h1 className="mx-auto mt-6 max-w-2xl text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white drop-shadow-sm">
              Latest updates and announcements from the school
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-white/90 text-lg leading-relaxed">
              Read official news, notices, and important updates published for students, parents, and staff.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {publicNews.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl bg-white border border-slate-200 shadow-lg p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-800">
                  {item.category}
                </span>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CalendarDays size={15} />
                  <span>{item.date}</span>
                </div>
              </div>

              <div className="mt-5 h-12 w-12 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center">
                <Newspaper size={22} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-950">{item.title}</h2>
              <p className="mt-3 text-slate-700 leading-relaxed">{item.summary}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
