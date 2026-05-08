import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Edit2, Trash2, ArrowLeft, Save, PlusCircle, X } from 'lucide-react';
import { toast } from 'sonner';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';
import { getTeachersByCampus } from '../../data/mockData';

type SalaryRecord = {
  month: string;
  amount: number;
  status: 'paid' | 'due' | 'unpaid';
};

export function Teachers() {
  const { campusId } = useParams<{ campusId: string }>();
  const [teachers, setTeachers] = useState(() => getTeachersByCampus(campusId || 'muhammad'));
  const [search, setSearch] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [isSalaryModalOpen, setIsSalaryModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddTeacherModalOpen, setIsAddTeacherModalOpen] = useState(false);
  const [editingMonth, setEditingMonth] = useState<string | null>(null);
  const [salaryMonthInput, setSalaryMonthInput] = useState('May 2026');
  const [salaryDraft, setSalaryDraft] = useState({
    month: '',
    amount: '',
    status: 'paid',
  });
  const [profileDraft, setProfileDraft] = useState({
    name: '',
    subject: '',
    classes: '',
    salary: '',
    status: 'Active',
  });
  const [newTeacherDraft, setNewTeacherDraft] = useState({
    name: '',
    subject: '',
    classes: '',
    salary: '',
    status: 'Active',
  });

  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) return;
    const q = query(collection(db, 'teachers'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setTeachers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as any)));
    });
  }, [campusId]);

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddTeacher = () => {
    setNewTeacherDraft({
      name: '',
      subject: '',
      classes: '',
      salary: '',
      status: 'Active',
    });
    setIsAddTeacherModalOpen(true);
  };

  const saveNewTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newTeacherDraft.name.trim();
    const subject = newTeacherDraft.subject.trim();
    const classes = newTeacherDraft.classes.trim();

    if (!name || !subject || !classes) {
      toast.error('Please fill in teacher name, subject, and classes.');
      return;
    }

    const nextTeacher = {
      id: `T${String(teachers.length + 1).padStart(3, '0')}`,
      name,
      subject,
      classes,
      salary: Number(newTeacherDraft.salary) || 0,
      campusId: campusId || 'muhammad',
      status: newTeacherDraft.status,
      joinDate: new Date().toISOString().slice(0, 10),
    };

    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (db) {
      void addDoc(collection(db, 'teachers'), {
        ...nextTeacher,
        createdAt: serverTimestamp(),
      }).then(() => toast.success('New teacher added'));
    } else {
      setTeachers((prev) => [nextTeacher, ...prev]);
      toast.success('New teacher added');
    }
    setIsAddTeacherModalOpen(false);
  };

  const handleDelete = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (confirm('Are you sure you want to remove this teacher?')) {
      setTeachers(teachers.filter((t) => t.id !== id));
      if (selectedTeacher?.id === id) setSelectedTeacher(null);
      toast.success('Teacher removed');
    }
  };

  const openTeacher = (teacher: any) => {
    setSelectedTeacher({
      ...teacher,
      salaryHistory: teacher.salaryHistory || [
        { month: 'Jan 2026', amount: teacher.salary, status: 'paid' },
        { month: 'Feb 2026', amount: teacher.salary, status: 'paid' },
        { month: 'Mar 2026', amount: 0, status: 'unpaid' },
      ] as SalaryRecord[],
    });
  };

  const openEditProfile = () => {
    console.log('Edit Profile clicked', { selectedTeacher });
    if (!selectedTeacher) {
      console.log('No selected teacher');
      return;
    }
    console.log('Setting profile draft');
    setProfileDraft({
      name: selectedTeacher.name || '',
      subject: selectedTeacher.subject || '',
      classes: selectedTeacher.classes || '',
      salary: String(selectedTeacher.salary || 0),
      status: selectedTeacher.status || 'Active',
    });
    console.log('Opening modal');
    setIsEditModalOpen(true);
  };

  const saveTeacherProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher) return;
    const updated = {
      ...selectedTeacher,
      name: profileDraft.name,
      subject: profileDraft.subject,
      classes: profileDraft.classes,
      salary: Number(profileDraft.salary) || 0,
      status: profileDraft.status,
    };
    setTeachers((prev) => prev.map((t) => (t.id === selectedTeacher.id ? updated : t)));
    setSelectedTeacher(updated);
    toast.success('Teacher profile updated');
  };

  const openSalaryRow = (record: SalaryRecord) => {
    setEditingMonth(record.month);
    setSalaryDraft({
      month: record.month,
      amount: String(record.amount || 0),
      status: record.status,
    });
  };

  const cancelSalaryEdit = () => {
    setEditingMonth(null);
    setSalaryDraft({ month: '', amount: '', status: 'paid' });
  };

  const saveSalaryRow = () => {
    if (!selectedTeacher || !editingMonth) return;
    const amount = Number(salaryDraft.amount) || 0;
    const status = salaryDraft.status as SalaryRecord['status'];
    const updatedHistory = (selectedTeacher.salaryHistory || []).map((record: SalaryRecord) =>
      record.month === editingMonth
        ? { month: salaryDraft.month || editingMonth, amount, status }
        : record
    );
    const totalPaid = updatedHistory.filter((r: SalaryRecord) => r.status === 'paid').reduce((sum: number, r: SalaryRecord) => sum + r.amount, 0);
    const totalDue = updatedHistory.filter((r: SalaryRecord) => r.status !== 'paid').reduce((sum: number, r: SalaryRecord) => sum + r.amount, 0);
    const updatedTeacher = {
      ...selectedTeacher,
      salaryHistory: updatedHistory,
      salaryPaid: totalPaid,
      salaryDue: totalDue,
    };
    setTeachers((prev) => prev.map((t) => (t.id === selectedTeacher.id ? updatedTeacher : t)));
    setSelectedTeacher(updatedTeacher);
    cancelSalaryEdit();
    toast.success('Salary record updated');
  };

  const addSalaryMonth = () => {
    if (!selectedTeacher) return;
    const month = salaryMonthInput.trim();
    if (!month) return;
    const current = selectedTeacher.salaryHistory || [];
    if (current.some((r: SalaryRecord) => r.month === month)) {
      toast.error('This month already exists');
      return;
    }
    const updatedHistory = [...current, { month, amount: 0, status: 'unpaid' as const }];
    const updatedTeacher = {
      ...selectedTeacher,
      salaryHistory: updatedHistory,
    };
    setTeachers((prev) => prev.map((t) => (t.id === selectedTeacher.id ? updatedTeacher : t)));
    setSelectedTeacher(updatedTeacher);
    toast.success('Salary month added');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Faculty Directory</h1>
          <p className="text-slate-500">Manage teaching staff, salary records, and assignments.</p>
        </div>
        <button
          onClick={handleAddTeacher}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm"
        >
          <Plus size={18} /> Add Teacher
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search teachers by name or subject..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Subject</th>
                <th className="p-4 font-medium">Classes Assigned</th>
                <th className="p-4 font-medium">Salary</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  onClick={() => openTeacher(teacher)}
                  className="border-b border-slate-50 hover:bg-slate-50 transition-colors group cursor-pointer"
                >
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs">
                      {teacher.name.charAt(0)}
                    </div>
                    {teacher.name}
                  </td>
                  <td className="p-4 text-slate-600">{teacher.subject}</td>
                  <td className="p-4 text-slate-600">{teacher.classes}</td>
                  <td className="p-4 text-slate-900 font-medium">Rs. {teacher.salary.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${teacher.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {teacher.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTeacher(teacher);
                          toast.info('Teacher profile opened');
                        }}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={(e) => handleDelete(teacher.id, e)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTeachers.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No teachers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedTeacher && (
          <div className="fixed inset-0 z-[110] flex flex-col bg-slate-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeacher(null)}
              className="absolute inset-0 bg-slate-900/10 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="relative z-10 h-full w-full overflow-y-auto"
            >
              <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
                  <button
                    onClick={() => setSelectedTeacher(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <div className="text-right">
                    <h2 className="text-lg font-bold text-slate-900 md:text-2xl">{selectedTeacher.name}</h2>
                    <p className="text-sm text-slate-500">{selectedTeacher.subject} • {selectedTeacher.classes}</p>
                  </div>
                </div>
              </div>

              <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8 space-y-6">
                <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-6">
                    <div className="rounded-3xl bg-primary-900 p-6 text-white shadow-xl">
                      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 text-3xl font-bold">
                            {selectedTeacher.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold md:text-3xl">{selectedTeacher.name}</h3>
                            <p className="text-primary-200">{selectedTeacher.subject}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="rounded-2xl bg-white/10 px-4 py-3 text-center">
                            <p className="text-xs text-primary-200">Salary</p>
                            <p className="text-lg font-bold">Rs. {Number(selectedTeacher.salary || 0).toLocaleString()}</p>
                          </div>
                          <div className="rounded-2xl bg-white/10 px-4 py-3 text-center">
                            <p className="text-xs text-primary-200">Paid</p>
                            <p className="text-lg font-bold">Rs. {(selectedTeacher.salaryPaid || 0).toLocaleString()}</p>
                          </div>
                          <div className="rounded-2xl bg-white/10 px-4 py-3 text-center">
                            <p className="text-xs text-primary-200">Due</p>
                            <p className="text-lg font-bold">Rs. {(selectedTeacher.salaryDue || 0).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
                      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">Profile Details</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs text-slate-500">Subject</p>
                          <p className="font-bold text-slate-900">{selectedTeacher.subject}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs text-slate-500">Classes Assigned</p>
                          <p className="font-bold text-slate-900">{selectedTeacher.classes}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs text-slate-500">Status</p>
                          <p className="font-bold text-slate-900">{selectedTeacher.status}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs text-slate-500">Base Salary</p>
                          <p className="font-bold text-slate-900">Rs. {Number(selectedTeacher.salary || 0).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
                      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">Salary Summary</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                          <p className="text-xs text-slate-500">Total Salary</p>
                          <p className="mt-1 font-bold text-slate-900">Rs. {Number(selectedTeacher.salary || 0).toLocaleString()}</p>
                        </div>
                        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                          <p className="text-xs text-emerald-600">Paid</p>
                          <p className="mt-1 font-bold text-emerald-900">Rs. {(selectedTeacher.salaryPaid || 0).toLocaleString()}</p>
                        </div>
                        <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center">
                          <p className="text-xs text-red-600">Remaining</p>
                          <p className="mt-1 font-bold text-red-900">Rs. {(selectedTeacher.salaryDue || 0).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Monthly Salary Record</h3>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={salaryMonthInput}
                            onChange={(e) => setSalaryMonthInput(e.target.value)}
                            className="w-36 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none"
                            placeholder="Month"
                          />
                          <button
                            type="button"
                            onClick={addSalaryMonth}
                            className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-3 py-2 text-sm font-bold text-white hover:bg-primary-800"
                          >
                            <PlusCircle size={16} /> Add
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-slate-50 text-slate-500">
                            <tr>
                              <th className="p-3 font-medium">Month</th>
                              <th className="p-3 font-medium">Amount</th>
                              <th className="p-3 font-medium">Status</th>
                              <th className="p-3 font-medium text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(selectedTeacher.salaryHistory || []).map((record: SalaryRecord) => (
                              <tr key={record.month} className="border-t border-slate-100">
                                <td className="p-3 font-medium text-slate-700">
                                  {editingMonth === record.month ? (
                                    <input
                                      value={salaryDraft.month}
                                      onChange={(e) => setSalaryDraft((prev) => ({ ...prev, month: e.target.value }))}
                                      className="w-full rounded-md border border-slate-200 px-2 py-1 outline-none"
                                    />
                                  ) : (
                                    record.month
                                  )}
                                </td>
                                <td className="p-3 font-semibold text-slate-900">
                                  {editingMonth === record.month ? (
                                    <input
                                      type="number"
                                      min="0"
                                      value={salaryDraft.amount}
                                      onChange={(e) => setSalaryDraft((prev) => ({ ...prev, amount: e.target.value }))}
                                      className="w-full rounded-md border border-slate-200 px-2 py-1 outline-none"
                                    />
                                  ) : (
                                    `Rs. ${record.amount}`
                                  )}
                                </td>
                                <td className="p-3">
                                  {editingMonth === record.month ? (
                                    <select
                                      value={salaryDraft.status}
                                      onChange={(e) => setSalaryDraft((prev) => ({ ...prev, status: e.target.value }))}
                                      className="rounded-md border border-slate-200 bg-white px-2 py-1 outline-none"
                                    >
                                      <option value="paid">paid</option>
                                      <option value="due">due</option>
                                      <option value="unpaid">unpaid</option>
                                    </select>
                                  ) : (
                                    <span className={`rounded-md px-2 py-1 text-xs font-bold capitalize ${record.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : record.status === 'due' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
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
                                          onClick={saveSalaryRow}
                                          className="inline-flex items-center gap-1 rounded-lg bg-primary-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-primary-800"
                                        >
                                          <Save size={14} /> Save
                                        </button>
                                        <button
                                          type="button"
                                          onClick={cancelSalaryEdit}
                                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => openSalaryRow(record)}
                                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                        >
                                          Edit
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

                    <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl">
                      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-300">Quick Actions</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log('Button clicked');
                            openEditProfile();
                          }}
                          className="rounded-2xl bg-white text-slate-900 px-4 py-3 font-bold hover:bg-slate-100 transition-colors"
                        >
                          Edit Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsSalaryModalOpen(true)}
                          className="rounded-2xl bg-primary-600 px-4 py-3 font-bold hover:bg-primary-500">
                          Record Salary
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">Teacher Profile Data</h3>
                  <div className="grid gap-4 md:grid-cols-4">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Subject</p>
                      <p className="font-bold text-slate-900">{selectedTeacher.subject}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Classes</p>
                      <p className="font-bold text-slate-900">{selectedTeacher.classes}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Status</p>
                      <p className="font-bold text-slate-900">{selectedTeacher.status}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Base Salary</p>
                      <p className="font-bold text-slate-900">Rs. {Number(selectedTeacher.salary || 0).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedTeacher && isSalaryModalOpen && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSalaryModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Record Salary</h2>
                  <p className="text-sm text-slate-500">{selectedTeacher.name}</p>
                </div>
                <button type="button" onClick={() => setIsSalaryModalOpen(false)} className="text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAddTeacherModalOpen && (
          <div className="fixed inset-0 z-[135] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddTeacherModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={saveNewTeacher}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Add Teacher</h2>
                  <p className="text-sm text-slate-500">Create a new faculty record</p>
                </div>
                <button type="button" onClick={() => setIsAddTeacherModalOpen(false)} className="text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Teacher Name</label>
                  <input
                    value={newTeacherDraft.name}
                    onChange={(e) => setNewTeacherDraft((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g. Ms. Amina"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Subject</label>
                  <input
                    value={newTeacherDraft.subject}
                    onChange={(e) => setNewTeacherDraft((p) => ({ ...p, subject: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g. Science"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Classes Assigned</label>
                  <input
                    value={newTeacherDraft.classes}
                    onChange={(e) => setNewTeacherDraft((p) => ({ ...p, classes: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g. 6th, 7th"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Salary</label>
                  <input
                    type="number"
                    value={newTeacherDraft.salary}
                    onChange={(e) => setNewTeacherDraft((p) => ({ ...p, salary: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g. 35000"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={newTeacherDraft.status}
                    onChange={(e) => setNewTeacherDraft((p) => ({ ...p, status: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddTeacherModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-primary-700 px-4 py-3 font-bold text-white hover:bg-primary-800"
                >
                  Save Teacher
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(() => {
          console.log('Modal condition check', { selectedTeacher: !!selectedTeacher, isEditModalOpen });
          return selectedTeacher && isEditModalOpen;
        })() && (
          <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={saveTeacherProfile}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Edit Profile</h2>
                  <p className="text-sm text-slate-500">{selectedTeacher.name}</p>
                </div>
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Teacher Name</label>
                  <input value={profileDraft.name} onChange={(e) => setProfileDraft((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Subject</label>
                  <input value={profileDraft.subject} onChange={(e) => setProfileDraft((p) => ({ ...p, subject: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Classes Assigned</label>
                  <input value={profileDraft.classes} onChange={(e) => setProfileDraft((p) => ({ ...p, classes: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Salary</label>
                  <input type="number" value={profileDraft.salary} onChange={(e) => setProfileDraft((p) => ({ ...p, salary: e.target.value }))} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100">
                  Cancel
                </button>
                <button type="submit" className="flex-1 rounded-xl bg-primary-700 px-4 py-3 font-bold text-white hover:bg-primary-800">
                  Save Profile
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
