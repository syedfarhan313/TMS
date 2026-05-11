import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers3, Plus, X, Users, GraduationCap, Building2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';

type ClassRow = {
  name: string;
  students: number;
  teachers: string[];
  campuses: string[];
  feePerStudent: number;
  id?: string;
};

const campusLabel: Record<string, string> = {
  muhammad: 'Muhammad Campus',
  ayesha: 'Ayesha Siddiqua Campus',
  baitul: 'Baitul Huffaz Campus',
};

export function Classes() {
  const { campusId } = useParams<{ campusId: string }>();
  const isSuperAdmin = campusId === 'muhammad';
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [classRows, setClassRows] = useState<ClassRow[]>([]);
  const [liveStudents, setLiveStudents] = useState<any[]>([]);
  const [liveTeachers, setLiveTeachers] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: '',
    students: '',
    feePerStudent: '',
    teacher: '',
    campus: campusId || 'muhammad',
  });

  const classes = useMemo<ClassRow[]>(() => {
    const students = liveStudents;
    const teachers = liveTeachers;

    const map = new Map<string, ClassRow>();
    students.forEach((student) => {
      const current = map.get(student.class) || {
        id: `auto-${student.class}-${Math.random()}`,
        name: student.class,
        students: 0,
        teachers: [],
        campuses: [],
        feePerStudent: 0,
      };
      current.students += 1;
      current.feePerStudent = Math.max(
        current.feePerStudent,
        Number(student.feePaid) || 0,
        Number(student.feeDue) || 0
      );
      const campusName = campusLabel[student.campusId] || student.campusId;
      if (!current.campuses.includes(campusName)) current.campuses.push(campusName);
      map.set(student.class, current);
    });

    teachers.forEach((teacher) => {
      const teacherClasses = teacher.classes.split(',').map((c) => c.trim());
      teacherClasses.forEach((cls) => {
        const current = map.get(cls) || {
          id: `auto-${cls}-${Math.random()}`,
          name: cls,
          students: 0,
          teachers: [],
          campuses: [],
          feePerStudent: 0,
        };
        if (!current.teachers.includes(teacher.name)) current.teachers.push(teacher.name);
        const campusName = campusLabel[teacher.campusId] || teacher.campusId;
        if (!current.campuses.includes(campusName)) current.campuses.push(campusName);
        map.set(cls, current);
      });
    });

    const builtInClasses = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
    return [...builtInClasses, ...classRows].sort((a, b) => a.name.localeCompare(b.name));
  }, [liveStudents, liveTeachers, classRows]);

  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) return;
    const classesQuery = query(collection(db, 'classes'), orderBy('createdAt', 'desc'));
    const studentsQuery = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const teachersQuery = query(collection(db, 'teachers'), orderBy('createdAt', 'desc'));

    const unsubClasses = onSnapshot(classesQuery, (snapshot) => {
      const remoteRows = snapshot.docs.map((doc) => {
        const data = doc.data() as Partial<ClassRow> & { campuses?: string[] };
        return {
          id: doc.id,
          name: data.name || doc.id,
          students: Number(data.students) || 0,
          teachers: Array.isArray(data.teachers) ? data.teachers : [],
          campuses: Array.isArray(data.campuses) ? data.campuses : [],
          feePerStudent: Number(data.feePerStudent) || 0,
        };
      });
      setClassRows(remoteRows);
    });
    const unsubStudents = onSnapshot(studentsQuery, (snapshot) => {
      setLiveStudents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    const unsubTeachers = onSnapshot(teachersQuery, (snapshot) => {
      setLiveTeachers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubClasses();
      unsubStudents();
      unsubTeachers();
    };
  }, [campusId]);

  const totalStudents = classes.reduce((sum, cls) => sum + cls.students, 0);
  const totalTeachers = new Set(classes.flatMap((cls) => cls.teachers)).size;

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const nextRow: ClassRow = {
      id: `local-${form.name}-${Date.now()}`,
      name: form.name.trim(),
      students: Number(form.students) || 0,
      teachers: form.teacher.trim() ? [form.teacher.trim()] : [],
      campuses: [campusLabel[form.campus] || form.campus],
      feePerStudent: Number(form.feePerStudent) || 0,
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) {
      setClassRows((prev) => {
        const existing = prev.filter((row) => row.name !== nextRow.name);
        return [...existing, nextRow];
      });
      toast.success(`Class ${nextRow.name} added successfully`);
    } else {
      void addDoc(collection(db, 'classes'), {
        ...nextRow,
        createdAt: serverTimestamp(),
      }).then(() => toast.success(`Class ${nextRow.name} added successfully`));
    }
    setForm({
      name: '',
      students: '',
      feePerStudent: '',
      teacher: '',
      campus: campusId || 'muhammad',
    });
    setIsAddOpen(false);
  };

  const handleDeleteClass = async (classId: string, className: string) => {
    const confirmed = window.confirm(`Are you sure you want to delete the class "${className}"?`);
    if (!confirmed) return;

    try {
      // Check if it's an auto-generated class, local class, or database class
      if (classId.startsWith('auto-')) {
        // For auto-generated classes (from students/teachers), just remove from display
        toast.info(`Class "${className}" is auto-generated and will reappear when students are added`);
        return;
      }

      if (classId.startsWith('local-')) {
        // For local classes (added through form but not in DB), just remove from state
        setClassRows((prev) => prev.filter((row) => row.id !== classId));
        toast.success(`Class "${className}" deleted successfully`);
        return;
      }

      // For database classes (from Firestore), delete from Firebase
      const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
      if (!db) return;

      await deleteDoc(doc(db, 'classes', classId));
      setClassRows((prev) => prev.filter((row) => row.id !== classId));
      toast.success(`Class "${className}" deleted successfully`);
    } catch (error) {
      toast.error('Failed to delete class');
      console.error('Delete error:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Classes</h1>
          <p className="text-slate-500">
            {isSuperAdmin ? 'All campuses class overview and management.' : 'Campus class overview and management.'}
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm"
        >
          <Plus size={18} /> Add New Class
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Layers3 className="text-primary-700" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{classes.length}</h3>
          <p className="text-slate-500 font-medium">Total Classes</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Users className="text-emerald-600" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{totalStudents}</h3>
          <p className="text-slate-500 font-medium">Total Students</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <GraduationCap className="text-purple-600" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{totalTeachers}</h3>
          <p className="text-slate-500 font-medium">Teachers Assigned</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div key={cls.name} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{cls.name}</h3>
                <p className="text-sm text-slate-500">
                  {cls.campuses.length ? cls.campuses.join(' • ') : 'No campus linked'}
                </p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-primary-50 text-primary-700 flex items-center justify-center">
                <Building2 size={20} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Students</p>
                <p className="text-2xl font-bold text-slate-900">{cls.students}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Fee / Student</p>
                <p className="text-2xl font-bold text-slate-900">Rs. {cls.feePerStudent}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Assigned Teachers</p>
              <div className="flex flex-wrap gap-2">
                {cls.teachers.length ? cls.teachers.map((teacher) => (
                  <span key={teacher} className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {teacher}
                  </span>
                )) : (
                  <span className="text-sm text-slate-500">No teacher assigned</span>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100">
              <button
                onClick={() => handleDeleteClass(cls.id || `class-${cls.name}`, cls.name)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium text-sm"
              >
                <Trash2 size={16} /> Delete Class
              </button>
            </div>
          </div>
        ))}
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
              onSubmit={handleAddClass}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Add New Class</h2>
                  <p className="text-sm text-slate-500">Create a new class with student and fee details.</p>
                </div>
                <button type="button" onClick={() => setIsAddOpen(false)} className="text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-1">Class Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. 11th, 12th, Hifz C"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Students</label>
                  <input
                    type="number"
                    min="0"
                    value={form.students}
                    onChange={(e) => setForm((prev) => ({ ...prev, students: e.target.value }))}
                    placeholder="Total students"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Fee / Student</label>
                  <input
                    type="number"
                    min="0"
                    value={form.feePerStudent}
                    onChange={(e) => setForm((prev) => ({ ...prev, feePerStudent: e.target.value }))}
                    placeholder="Monthly fee"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Teacher Name</label>
                  <input
                    value={form.teacher}
                    onChange={(e) => setForm((prev) => ({ ...prev, teacher: e.target.value }))}
                    placeholder="Assigned teacher"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Campus</label>
                  <select
                    value={form.campus}
                    onChange={(e) => setForm((prev) => ({ ...prev, campus: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                  >
                    <option value="muhammad">Muhammad Campus</option>
                    <option value="ayesha">Ayesha Siddiqua Campus</option>
                    <option value="baitul">Baitul Huffaz Campus</option>
                  </select>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button type="button" onClick={() => setIsAddOpen(false)} className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100">
                  Cancel
                </button>
                <button type="submit" className="flex-1 rounded-xl bg-primary-700 px-4 py-3 font-bold text-white hover:bg-primary-800">
                  Save Class
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
