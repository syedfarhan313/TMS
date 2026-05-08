import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  MoreVertical,
  X,
  Edit2,
  Trash2,
  User,
  Phone,
  Calendar,
  CreditCard,
  Check,
  Save,
  PlusCircle,
  ArrowLeft } from
'lucide-react';
import { toast } from 'sonner';
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';
import { getStudentsByCampus } from '../../data/mockData';
type ClassDoc = {
  id: string;
  name: string;
};
export function Students() {
  const { campusId } = useParams<{
    campusId: string;
  }>();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const showNewModal = searchParams.get('new') === 'true';
  const [students, setStudents] = useState(() =>
  getStudentsByCampus(campusId || 'muhammad')
  );
  const [availableClasses, setAvailableClasses] = useState<ClassDoc[]>([]);
  const [search, setSearch] = useState(initialQuery);
  const [isAddModalOpen, setIsAddModalOpen] = useState(showNewModal);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [feePaidInput, setFeePaidInput] = useState('');
  const [feeDueInput, setFeeDueInput] = useState('');
  const [feeMonthInput, setFeeMonthInput] = useState('May 2026');
  const [editingMonth, setEditingMonth] = useState<string | null>(null);
  const [historyDraft, setHistoryDraft] = useState({
    month: '',
    paid: '',
    due: '',
    status: 'paid'
  });
  const [profileDraft, setProfileDraft] = useState({
    name: '',
    parentName: '',
    parentPhone: '',
    dob: '',
    class: ''
  });
  const [newStudentDraft, setNewStudentDraft] = useState({
    name: '',
    class: '',
    parentName: '',
    parentPhone: '',
    rollNo: '',
    feePaid: '0',
    feeDue: '0',
  });
  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) return;
    const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setStudents(
        snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as any))
      );
    });
  }, [campusId]);
  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) return;
    const q = query(collection(db, 'classes'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setAvailableClasses(
        snapshot.docs.map((doc) => {
          const data = doc.data() as { name?: string };
          return {
            id: doc.id,
            name: data.name || doc.id
          };
        })
      );
    });
  }, [campusId]);
  const classOptions = useMemo(
    () => availableClasses.map((cls) => cls.name).filter(Boolean),
    [availableClasses]
  );
  useEffect(() => {
    if (!newStudentDraft.class && classOptions.length) {
      setNewStudentDraft((prev) => ({ ...prev, class: classOptions[0] }));
    }
  }, [classOptions, newStudentDraft.class]);
  // Filter students based on search
  const filteredStudents = students.filter(
    (s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNo.includes(search) ||
    s.class.toLowerCase().includes(search.toLowerCase())
  );
  const handleExport = () => {
    const rows = [
      ['Roll No', 'Name', 'Class', 'Fee Status', 'Parent Name', 'Parent Phone'],
      ...filteredStudents.map((student) => [
        student.rollNo,
        student.name,
        student.class,
        student.feeStatus,
        student.parentName || '',
        student.parentPhone || ''
      ])
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `students-${campusId || 'campus'}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Students exported successfully');
  };
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    const nextStudent = {
      name: newStudentDraft.name.trim(),
      rollNo: newStudentDraft.rollNo.trim() || `S${Date.now()}`,
      class: newStudentDraft.class.trim(),
      campusId: campusId || 'muhammad',
      feeStatus:
        Number(newStudentDraft.feeDue) <= 0
          ? 'paid'
          : Number(newStudentDraft.feePaid) > 0
            ? 'due'
            : 'unpaid',
      feePaid: Number(newStudentDraft.feePaid) || 0,
      feeDue: Number(newStudentDraft.feeDue) || 0,
      parentName: newStudentDraft.parentName.trim(),
      parentPhone: newStudentDraft.parentPhone.trim(),
      dob: '',
      feeHistory: [],
      createdAt: serverTimestamp(),
    };
    if (db) {
      if (!nextStudent.name || !nextStudent.class || !nextStudent.parentName) {
        toast.error('Please fill student name, class, and parent name.');
        return;
      }
      if (!classOptions.length) {
        toast.error('Please create a class first before adding students.');
        return;
      }
      void addDoc(collection(db, 'students'), nextStudent).then(() => {
        toast.success('Student added successfully');
      });
    } else {
      toast.success('Student added successfully');
    }
    setNewStudentDraft({
      name: '',
      class: classOptions[0] || '',
      parentName: '',
      parentPhone: '',
      rollNo: '',
      feePaid: '0',
      feeDue: '0',
    });
    setIsAddModalOpen(false);
  };
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this student?')) {
      const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
      if (db) {
        void deleteDoc(doc(db, 'students', id)).then(() => toast.success('Student deleted'));
      } else {
        setStudents(students.filter((s) => s.id !== id));
        toast.success('Student deleted');
      }
    }
  };
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedStudent) return;
    setProfileDraft({
      name: selectedStudent.name || '',
      parentName: selectedStudent.parentName || '',
      parentPhone: selectedStudent.parentPhone || '',
      dob: selectedStudent.dob || '',
      class: selectedStudent.class || ''
    });
    setIsEditModalOpen(true);
  };
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const updatedStudent = {
      ...selectedStudent,
      ...profileDraft
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void updateDoc(doc(db, 'students', selectedStudent.id), {
        ...updatedStudent,
      }).then(() => toast.success('Profile updated'));
    } else {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === selectedStudent.id ? updatedStudent : student
        )
      );
      setSelectedStudent(updatedStudent);
      toast.success('Profile updated');
    }
    setIsEditModalOpen(false);
  };
  const openFeeModal = () => {
    if (!selectedStudent) return;
    setFeePaidInput(String(selectedStudent.feePaid ?? 0));
    setFeeDueInput(String(selectedStudent.feeDue ?? 0));
    setIsFeeModalOpen(true);
  };
  const handleSaveFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const feePaid = Number(feePaidInput) || 0;
    const feeDue = Number(feeDueInput) || 0;
    const feeStatus = feeDue <= 0 ? 'paid' : feePaid > 0 ? 'due' : 'unpaid';
    const currentHistory = Array.isArray(selectedStudent.feeHistory)
      ? selectedStudent.feeHistory
      : [];
    const updatedStudent = {
      ...selectedStudent,
      feePaid,
      feeDue,
      feeStatus,
      feeHistory: [
        ...currentHistory.filter((record: any) => record.month !== feeMonthInput),
        {
          month: feeMonthInput,
          paid: feePaid,
          due: feeDue,
          status: feeStatus
        }
      ].sort((a: any, b: any) => a.month.localeCompare(b.month))
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void updateDoc(doc(db, 'students', selectedStudent.id), updatedStudent).then(() => {
        toast.success('Fee record updated');
      });
    } else {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === selectedStudent.id ? updatedStudent : student
        )
      );
      setSelectedStudent(updatedStudent);
      toast.success('Fee record updated');
    }
    setIsFeeModalOpen(false);
  };
  const startEditHistory = (record: any) => {
    setEditingMonth(record.month);
    setHistoryDraft({
      month: record.month,
      paid: String(record.paid ?? 0),
      due: String(record.due ?? 0),
      status: record.status || 'paid'
    });
  };
  const cancelEditHistory = () => {
    setEditingMonth(null);
    setHistoryDraft({
      month: '',
      paid: '',
      due: '',
      status: 'paid'
    });
  };
  const saveHistoryRow = () => {
    if (!selectedStudent || !editingMonth) return;
    const paid = Number(historyDraft.paid) || 0;
    const due = Number(historyDraft.due) || 0;
    const status = historyDraft.status;
    const currentHistory = Array.isArray(selectedStudent.feeHistory)
      ? selectedStudent.feeHistory
      : [];
    const updatedHistory = currentHistory.map((record: any) =>
      record.month === editingMonth
        ? {
            month: historyDraft.month || editingMonth,
            paid,
            due,
            status
          }
        : record
    );
    const updatedStudent = {
      ...selectedStudent,
      feeHistory: updatedHistory,
      feePaid: updatedHistory.reduce(
        (sum: number, record: any) => sum + Number(record.paid || 0),
        0
      ),
      feeDue: updatedHistory.reduce(
        (sum: number, record: any) => sum + Number(record.due || 0),
        0
      ),
      feeStatus: updatedHistory.some((record: any) => record.due > 0)
        ? 'due'
        : 'paid'
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void updateDoc(doc(db, 'students', selectedStudent.id), updatedStudent).then(() => {
        toast.success('Monthly fee row updated');
      });
    } else {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === selectedStudent.id ? updatedStudent : student
        )
      );
      setSelectedStudent(updatedStudent);
      toast.success('Monthly fee row updated');
    }
    cancelEditHistory();
  };
  const deleteHistoryRow = (month: string) => {
    if (!selectedStudent) return;
    if (!confirm('Delete this monthly fee record?')) return;
    const currentHistory = Array.isArray(selectedStudent.feeHistory)
      ? selectedStudent.feeHistory
      : [];
    const updatedHistory = currentHistory.filter(
      (record: any) => record.month !== month
    );
    const updatedStudent = {
      ...selectedStudent,
      feeHistory: updatedHistory,
      feePaid: updatedHistory.reduce(
        (sum: number, record: any) => sum + Number(record.paid || 0),
        0
      ),
      feeDue: updatedHistory.reduce(
        (sum: number, record: any) => sum + Number(record.due || 0),
        0
      ),
      feeStatus: updatedHistory.some((record: any) => record.due > 0)
        ? 'due'
        : updatedHistory.length
          ? 'paid'
          : 'unpaid'
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void updateDoc(doc(db, 'students', selectedStudent.id), updatedStudent).then(() => {
        toast.success('Monthly fee record deleted');
      });
    } else {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === selectedStudent.id ? updatedStudent : student
        )
      );
      setSelectedStudent(updatedStudent);
      toast.success('Monthly fee record deleted');
    }
  };
  const addBlankHistoryRow = () => {
    if (!selectedStudent) return;
    const newMonth = feeMonthInput || 'New Month';
    const currentHistory = Array.isArray(selectedStudent.feeHistory)
      ? selectedStudent.feeHistory
      : [];
    if (currentHistory.some((record: any) => record.month === newMonth)) {
      toast.error('This month already exists');
      return;
    }
    const updatedHistory = [
      ...currentHistory,
      { month: newMonth, paid: 0, due: 0, status: 'unpaid' }
    ];
    const updatedStudent = {
      ...selectedStudent,
      feeHistory: updatedHistory
    };
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void updateDoc(doc(db, 'students', selectedStudent.id), updatedStudent).then(() => {
        toast.success('Blank month added');
      });
    } else {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === selectedStudent.id ? updatedStudent : student
        )
      );
      setSelectedStudent(updatedStudent);
      toast.success('Blank month added');
    }
  };
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Students Directory
          </h1>
          <p className="text-slate-500">
            Manage student records and fee records.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            onClick={handleExport}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition-colors shadow-sm">
            
            <Save size={18} /> Export
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm">
            
            <Plus size={18} /> Add Student
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18} />
          
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll no, or class..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none" />
          
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500">
            <option value="">All Classes</option>
            <option value="10th">10th</option>
            <option value="9th">9th</option>
            <option value="8th">8th</option>
            <option value="Hifz">Hifz</option>
          </select>
          <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-primary-500">
            <option value="">Fee Status</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="p-4 font-medium">Roll No</th>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Class</th>
                <th className="p-4 font-medium">Fee Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) =>
              <tr
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors group">
                
                  <td className="p-4 text-slate-600 font-medium">
                    {student.rollNo}
                  </td>
                  <td className="p-4 font-bold text-slate-900">
                    {student.name}
                  </td>
                  <td className="p-4 text-slate-600">{student.class}</td>
                  <td className="p-4">
                    <span
                    className={`px-3 py-1 rounded-full text-xs font-bold capitalize
                      ${student.feeStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' : student.feeStatus === 'due' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}
                    `}>
                    
                      {student.feeStatus}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                      onClick={handleEdit}
                      className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                      
                        <Edit2 size={16} />
                      </button>
                      <button
                      onClick={(e) => handleDelete(student.id, e)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
              {filteredStudents.length === 0 &&
              <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No students found matching your criteria.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      <AnimatePresence>
        {isAddModalOpen &&
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
            onClick={() => setIsAddModalOpen(false)}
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
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-bold text-slate-900">
                  Add New Student
                </h2>
                <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-900">
                
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleAddStudent} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                  <input
                    type="text"
                    required
                    value={newStudentDraft.name}
                    onChange={(e) => setNewStudentDraft((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                  
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      Roll No
                    </label>
                    <input
                      type="text"
                      value={newStudentDraft.rollNo}
                      onChange={(e) => setNewStudentDraft((prev) => ({ ...prev, rollNo: e.target.value }))}
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none"
                      placeholder="e.g. 231"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      Class
                    </label>
                      <select
                        required
                        value={newStudentDraft.class}
                        onChange={(e) => setNewStudentDraft((prev) => ({ ...prev, class: e.target.value }))}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                        disabled={!classOptions.length}
                      >
                        {classOptions.length ? (
                          <>
                            <option value="">Select Class</option>
                            {classOptions.map((className) => (
                              <option key={className} value={className}>
                                {className}
                              </option>
                            ))}
                          </>
                        ) : (
                          <option value="">No classes available</option>
                        )}
                      </select>
                      {!classOptions.length && (
                        <p className="mt-2 text-xs text-amber-600">
                          Add a class first from the Classes page, then student options will appear here.
                        </p>
                      )}
                    </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Parent Name
                  </label>
                  <input
                  type="text"
                  required
                  value={newStudentDraft.parentName}
                  onChange={(e) => setNewStudentDraft((prev) => ({ ...prev, parentName: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Parent Phone
                  </label>
                  <input
                  type="tel"
                  required
                  value={newStudentDraft.parentPhone}
                  onChange={(e) => setNewStudentDraft((prev) => ({ ...prev, parentPhone: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
                <div className="pt-4 flex justify-end gap-3">
                  <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100">
                  
                    Cancel
                  </button>
                  <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-bold bg-primary-700 text-white hover:bg-primary-800">
                  
                    Save Student
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Profile Drawer */}
      <AnimatePresence>
        {selectedStudent &&
        <div className="fixed inset-0 z-[100] flex flex-col">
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
            onClick={() => setSelectedStudent(null)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
          
            <motion.div
            initial={{
              x: '100%'
            }}
            animate={{
              x: 0
            }}
            exit={{
              x: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="relative w-full bg-white h-full shadow-2xl flex flex-col">
            
              <div className="p-6 bg-primary-900 text-white flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-bold">
                    {selectedStudent.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">
                      {selectedStudent.name}
                    </h2>
                    <p className="text-primary-200">
                      Roll No: {selectedStudent.rollNo} • Class{' '}
                      {selectedStudent.class}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/15">
                  <ArrowLeft size={18} /> Back
                </button>
              </div>

              <div className="mx-auto w-full max-w-7xl p-6 flex-1 overflow-y-auto space-y-8">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                    Personal Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-slate-700">
                      <User className="text-slate-400" size={20} />
                      <div>
                        <p className="text-xs text-slate-500">Parent Name</p>
                        <p className="font-medium">
                          {selectedStudent.parentName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Phone className="text-slate-400" size={20} />
                      <div>
                        <p className="text-xs text-slate-500">Contact</p>
                        <p className="font-medium">
                          {selectedStudent.parentPhone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Calendar className="text-slate-400" size={20} />
                      <div>
                        <p className="text-xs text-slate-500">Date of Birth</p>
                        <p className="font-medium">{selectedStudent.dob}</p>
                      </div>
                    </div>
                  </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                      Fee Snapshot
                    </h3>
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-600 font-medium">
                          Original Fee Record
                        </span>
                        <span className="font-bold text-slate-900">
                          Rs. {selectedStudent.feePaid + selectedStudent.feeDue}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500">
                        Showing the original campus fee data saved in Firestore.
                      </p>
                    </div>
                  </div>

                </div>

                <div className="lg:col-span-2">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                    Monthly Fee History
                  </h3>
                  <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                    <div className="p-3 border-b border-slate-100 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between bg-slate-50">
                      <p className="text-sm text-slate-500">
                        Edit each month, mark paid/due/unpaid, and save instantly.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={feeMonthInput}
                          onChange={(e) => setFeeMonthInput(e.target.value)}
                          className="px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none"
                          placeholder="Month label"
                        />
                        <button
                          type="button"
                          onClick={addBlankHistoryRow}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50">
                          <PlusCircle size={16} /> Add Month
                        </button>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                          <tr>
                            <th className="p-3 font-medium">Month</th>
                            <th className="p-3 font-medium">Paid</th>
                            <th className="p-3 font-medium">Due</th>
                            <th className="p-3 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(selectedStudent.feeHistory || []).map((record: any) => (
                            <tr key={record.month} className="border-t border-slate-100">
                              <td className="p-3 text-slate-700 font-medium">
                                {editingMonth === record.month ? (
                                  <input
                                    value={historyDraft.month}
                                    onChange={(e) =>
                                      setHistoryDraft((prev) => ({
                                        ...prev,
                                        month: e.target.value
                                      }))
                                    }
                                    className="w-full px-2 py-1 rounded-md border border-slate-200 outline-none"
                                  />
                                ) : (
                                  record.month
                                )}
                              </td>
                              <td className="p-3 text-emerald-700 font-semibold">
                                {editingMonth === record.month ? (
                                  <input
                                    type="number"
                                    min="0"
                                    value={historyDraft.paid}
                                    onChange={(e) =>
                                      setHistoryDraft((prev) => ({
                                        ...prev,
                                        paid: e.target.value
                                      }))
                                    }
                                    className="w-full px-2 py-1 rounded-md border border-slate-200 outline-none"
                                  />
                                ) : (
                                  `Rs. ${record.paid}`
                                )}
                              </td>
                              <td className="p-3 text-red-700 font-semibold">
                                {editingMonth === record.month ? (
                                  <input
                                    type="number"
                                    min="0"
                                    value={historyDraft.due}
                                    onChange={(e) =>
                                      setHistoryDraft((prev) => ({
                                        ...prev,
                                        due: e.target.value
                                      }))
                                    }
                                    className="w-full px-2 py-1 rounded-md border border-slate-200 outline-none"
                                  />
                                ) : (
                                  `Rs. ${record.due}`
                                )}
                              </td>
                              <td className="p-3">
                                {editingMonth === record.month ? (
                                  <select
                                    value={historyDraft.status}
                                    onChange={(e) =>
                                      setHistoryDraft((prev) => ({
                                        ...prev,
                                        status: e.target.value
                                      }))
                                    }
                                    className="px-2 py-1 rounded-md border border-slate-200 outline-none bg-white">
                                    <option value="paid">paid</option>
                                    <option value="due">due</option>
                                    <option value="unpaid">unpaid</option>
                                  </select>
                                ) : (
                                  <span className={`px-2 py-1 rounded-md text-xs font-bold capitalize ${record.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : record.status === 'due' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                                    {record.status}
                                  </span>
                                )}
                              </td>
                              <td className="p-3 text-right">
                                <div className="flex justify-end gap-2">
                                  {editingMonth === record.month ? (
                                    <>
                                      <button
                                        type="button"
                                        onClick={saveHistoryRow}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-700 text-white text-xs font-bold hover:bg-primary-800">
                                        <Save size={14} /> Save
                                      </button>
                                      <button
                                        type="button"
                                        onClick={cancelEditHistory}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200">
                                        Cancel
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => startEditHistory(record)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50">
                                        <Edit2 size={14} /> Edit
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => deleteHistoryRow(record.month)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50">
                                        <Trash2 size={14} /> Delete
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
                    Fee Record
                    <span
                    className={`px-2 py-1 rounded-md text-xs font-bold capitalize
                      ${selectedStudent.feeStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' : selectedStudent.feeStatus === 'due' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}
                    `}>
                    
                      {selectedStudent.feeStatus}
                    </span>
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                      <p className="text-xs text-emerald-600 font-bold mb-1">
                        Paid Amount
                      </p>
                      <p className="text-xl font-bold text-emerald-900">
                        Rs. {selectedStudent.feePaid}
                      </p>
                    </div>
                    <div className="bg-red-50 rounded-2xl p-4 border border-red-100">
                      <p className="text-xs text-red-600 font-bold mb-1">
                        Due Amount
                      </p>
                      <p className="text-xl font-bold text-red-900">
                        Rs. {selectedStudent.feeDue}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                      <p className="text-xs text-slate-500">Total Fee</p>
                      <p className="font-bold text-slate-900">
                        Rs. {selectedStudent.feePaid + selectedStudent.feeDue}
                      </p>
                    </div>
                    <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-100">
                      <p className="text-xs text-emerald-600">Paid</p>
                      <p className="font-bold text-emerald-900">Rs. {selectedStudent.feePaid}</p>
                    </div>
                    <div className="bg-red-50 rounded-2xl p-3 border border-red-100">
                      <p className="text-xs text-red-600">Remaining</p>
                      <p className="font-bold text-red-900">Rs. {selectedStudent.feeDue}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button
                  onClick={handleEdit}
                  className="flex-1 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-colors">
                  Edit Profile
                </button>
                <button
                  onClick={openFeeModal}
                  className="flex-1 py-3 bg-primary-700 text-white rounded-xl font-bold hover:bg-primary-800 transition-colors">
                  Record Fee
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen &&
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={handleSaveProfile}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Edit Profile</h2>
                  <p className="text-sm text-slate-500">{selectedStudent?.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-slate-400 hover:text-slate-900"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Student Name</label>
                  <input
                    value={profileDraft.name}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Class</label>
                  <input
                    value={profileDraft.class}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, class: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Parent Name</label>
                  <input
                    value={profileDraft.parentName}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, parentName: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Parent Phone</label>
                  <input
                    value={profileDraft.parentPhone}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, parentPhone: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-1">Date of Birth</label>
                  <input
                    value={profileDraft.dob}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, dob: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-primary-700 px-4 py-3 font-bold text-white hover:bg-primary-800"
                >
                  Save Profile
                </button>
              </div>
            </motion.form>
          </div>
        }
      </AnimatePresence>

      {/* Fee Modal */}
      <AnimatePresence>
        {isFeeModalOpen &&
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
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
            onClick={() => setIsFeeModalOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
          
            <motion.form
            onSubmit={handleSaveFee}
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 16
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 16
            }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Update Fee Record
                  </h2>
                  <p className="text-sm text-slate-500">
                    {selectedStudent?.name} - Roll No: {selectedStudent?.rollNo}
                  </p>
                </div>
                <button
                type="button"
                onClick={() => setIsFeeModalOpen(false)}
                className="text-slate-400 hover:text-slate-900">
                
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Month
                  </label>
                  <input
                    type="text"
                    value={feeMonthInput}
                    onChange={(e) => setFeeMonthInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Paid Amount
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={feePaidInput}
                    onChange={(e) => setFeePaidInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Due Amount
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={feeDueInput}
                    onChange={(e) => setFeeDueInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <p className="text-sm text-slate-500">
                  Admin yahan se dekh aur update kar sakta hai ke kitna jama hua hai aur kitna baqi hai.
                </p>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsFeeModalOpen(false)}
                  className="flex-1 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary-700 text-white rounded-xl font-bold hover:bg-primary-800 transition-colors">
                  Save Fee
                </button>
              </div>
            </motion.form>
          </div>
        }
      </AnimatePresence>
    </div>);

}
