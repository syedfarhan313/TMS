import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Newspaper, CalendarDays, Megaphone, Clock3, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { collection, addDoc, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';

type NewsItem = {
  id: string;
  title: string;
  summary: string;
  category: string;
  audience: string;
  status: 'Published' | 'Draft';
  date: string;
};

export function News() {
  const { campusId } = useParams<{ campusId: string }>();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [form, setForm] = useState({
    title: '',
    summary: '',
    category: 'Academic',
    audience: 'All Campuses',
    status: 'Published' as NewsItem['status'],
  });

  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) {
      return;
    }

    const newsQuery = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      newsQuery,
      (snapshot) => {
        const remoteItems = snapshot.docs.map((doc) => {
          const data = doc.data() as Partial<NewsItem> & { createdAt?: { toDate?: () => Date } };
          const createdAtDate = data.createdAt?.toDate?.();
          return {
            id: doc.id,
            title: data.title || 'Untitled',
            summary: data.summary || '',
            category: data.category || 'Academic',
            audience: data.audience || 'All Campuses',
            status: (data.status as NewsItem['status']) || 'Published',
            date: createdAtDate
              ? createdAtDate.toLocaleDateString('en-US', {
                  month: 'long',
                  day: '2-digit',
                  year: 'numeric',
                })
              : data.date || '',
          };
        });
        setItems(remoteItems);
      },
      () => {
        toast.error('Could not load live news from Firestore.');
      }
    );

    return () => unsubscribe();
  }, [campusId]);

  const stats = useMemo(
    () => ({
      total: items.length,
      published: items.filter((item) => item.status === 'Published').length,
      drafts: items.filter((item) => item.status === 'Draft').length,
    }),
    [items]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) {
      toast.error('Title and summary are required');
      return;
    }

    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) {
      toast.error('Firestore is not configured for this campus.');
      return;
    }

    const newsPayload = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      category: form.category,
      audience: form.audience,
      status: form.status,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
      createdAt: serverTimestamp(),
    };

    const saveAction = editingItem
      ? updateDoc(doc(db, 'news', editingItem.id), {
          ...newsPayload,
          updatedAt: serverTimestamp(),
        })
      : addDoc(collection(db, 'news'), newsPayload);

    void saveAction.then(() => {
      toast.success(editingItem ? 'News updated successfully' : 'News published successfully');
    });

    setForm({
      title: '',
      summary: '',
      category: 'Academic',
      audience: 'All Campuses',
      status: 'Published',
    });
    setEditingItem(null);
    setIsAddOpen(false);
  };

  const handleDelete = (item: NewsItem) => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) {
      toast.error('Firestore is not configured for this campus.');
      return;
    }
    if (!confirm('Delete this news item?')) return;
    void deleteDoc(doc(db, 'news', item.id)).then(() => {
      toast.success('News deleted');
    });
  };

  const openEdit = (item: NewsItem) => {
    setEditingItem(item);
    setForm({
      title: item.title,
      summary: item.summary,
      category: item.category,
      audience: item.audience,
      status: item.status,
    });
    setIsAddOpen(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">News</h1>
          <p className="text-slate-500">
            Publish school updates, announcements, and notices without images.
            {campusId ? ` Campus: ${campusId}` : ''}
          </p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setForm({
              title: '',
              summary: '',
              category: 'Academic',
              audience: 'All Campuses',
              status: 'Published',
            });
            setIsAddOpen(true);
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm"
        >
          <Plus size={18} /> Publish News
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <Newspaper className="text-primary-700 mb-3" />
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats.total}</h3>
          <p className="text-slate-500 font-medium">Total News</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <Megaphone className="text-emerald-600 mb-3" />
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats.published}</h3>
          <p className="text-slate-500 font-medium">Published</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <Clock3 className="text-amber-600 mb-3" />
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats.drafts}</h3>
          <p className="text-slate-500 font-medium">Drafts</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">News Feed</h3>
            <p className="text-sm text-slate-500">Text-only announcements for portal and website use.</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="px-2.5 py-1 rounded-full bg-primary-50 text-primary-700">{item.category}</span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{item.audience}</span>
                  <span className={`px-2.5 py-1 rounded-full ${item.status === 'Published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {item.status}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                <p className="text-slate-600 max-w-3xl leading-relaxed">{item.summary}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 md:justify-end">
                <CalendarDays size={16} />
                <span>{item.date}</span>
              </div>
              <div className="flex items-center gap-2 md:justify-end">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{editingItem ? 'Edit News' : 'Publish News'}</h2>
                  <p className="text-sm text-slate-500">Create a text-only school news announcement.</p>
                </div>
                <button type="button" onClick={() => setIsAddOpen(false)} className="text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-1">News Title</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Enter news title"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-1">Summary</label>
                  <textarea
                    value={form.summary}
                    onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                    rows={5}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200 resize-none"
                    placeholder="Write the full news update here"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Category</label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Academic / Events / Notice"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Audience</label>
                  <input
                    value={form.audience}
                    onChange={(e) => setForm((prev) => ({ ...prev, audience: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="All Campuses / Parents / Students"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as NewsItem['status'] }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200 bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-3 rounded-xl bg-primary-700 text-white font-bold hover:bg-primary-800"
                >
                  {editingItem ? 'Update' : 'Publish'}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
