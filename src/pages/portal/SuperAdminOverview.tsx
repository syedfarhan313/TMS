import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Users, GraduationCap, Building2, Shield, KeyRound, Eye, EyeOff, X, Save } from 'lucide-react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';
import { campuses } from '../../data/mockData';

type PortalAccount = {
  campusId: string;
  email: string;
  password: string;
};

type LiveStudent = {
  id: string;
  name: string;
  rollNo: string;
  class: string;
  campusId: string;
};

type LiveTeacher = {
  id: string;
  name: string;
  subject: string;
  campusId: string;
};

const initialAccounts: PortalAccount[] = [
  { campusId: 'muhammad', email: 'TMSSCHOOL1979@gmail.com', password: 'Star21700@' },
  { campusId: 'ayesha', email: 'ayeshasiddiqua@gmail.com', password: 'ayesha123' },
  { campusId: 'baitul', email: 'baitulhuffaz@gmail.com', password: 'huffaz123' }
];

export function SuperAdminOverview() {
  const { campusId } = useParams<{ campusId: string }>();
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState<PortalAccount[]>(initialAccounts);
  const [selectedAccount, setSelectedAccount] = useState<PortalAccount | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [draftPassword, setDraftPassword] = useState('');
  const [campusCounts, setCampusCounts] = useState<Record<string, { students: number; teachers: number }>>({
    muhammad: { students: 0, teachers: 0 },
    ayesha: { students: 0, teachers: 0 },
    baitul: { students: 0, teachers: 0 }
  });
  const [recentStudents, setRecentStudents] = useState<LiveStudent[]>([]);
  const [recentTeachers, setRecentTeachers] = useState<LiveTeacher[]>([]);
  const isSuperAdmin = campusId === 'muhammad';

  useEffect(() => {
    const campusKeys = ['muhammad', 'ayesha', 'baitul'] as const;
    const unsubs: Array<() => void> = [];

    campusKeys.forEach((key) => {
      const db = getCampusFirestore(key);
      if (!db) return;

      const studentsQuery = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
      const teachersQuery = query(collection(db, 'teachers'), orderBy('createdAt', 'desc'));

      const counts = { students: 0, teachers: 0 };

      const unsubStudents = onSnapshot(studentsQuery, (snapshot) => {
        counts.students = snapshot.size;
        setCampusCounts((prev) => ({
          ...prev,
          [key]: { ...prev[key], students: snapshot.size }
        }));
      });

      const unsubTeachers = onSnapshot(teachersQuery, (snapshot) => {
        counts.teachers = snapshot.size;
        setCampusCounts((prev) => ({
          ...prev,
          [key]: { ...prev[key], teachers: snapshot.size }
        }));
      });

      unsubs.push(unsubStudents, unsubTeachers);
    });

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, []);

  useEffect(() => {
    const campusKeys = ['muhammad', 'ayesha', 'baitul'] as const;
    const studentsByCampus: LiveStudent[] = [];
    const teachersByCampus: LiveTeacher[] = [];
    const unsubs: Array<() => void> = [];

    campusKeys.forEach((key) => {
      const db = getCampusFirestore(key);
      if (!db) return;
      const studentsQuery = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
      const teachersQuery = query(collection(db, 'teachers'), orderBy('createdAt', 'desc'));

      unsubs.push(
        onSnapshot(studentsQuery, (snapshot) => {
          const campusStudents = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<LiveStudent, 'id'>),
            campusId: key
          }));
          const merged = [
            ...campusStudents,
            ...studentsByCampus.filter((student) => student.campusId !== key)
          ].slice(0, 6);
          studentsByCampus.splice(0, studentsByCampus.length, ...merged);
          setRecentStudents([...studentsByCampus]);
        }),
        onSnapshot(teachersQuery, (snapshot) => {
          const campusTeachers = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<LiveTeacher, 'id'>),
            campusId: key
          }));
          const merged = [
            ...campusTeachers,
            ...teachersByCampus.filter((teacher) => teacher.campusId !== key)
          ].slice(0, 6);
          teachersByCampus.splice(0, teachersByCampus.length, ...merged);
          setRecentTeachers([...teachersByCampus]);
        })
      );
    });

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, []);

  const totalStudents = useMemo(
    () => campusCounts.muhammad.students + campusCounts.ayesha.students + campusCounts.baitul.students,
    [campusCounts]
  );
  const totalTeachers = useMemo(
    () => campusCounts.muhammad.teachers + campusCounts.ayesha.teachers + campusCounts.baitul.teachers,
    [campusCounts]
  );

  if (!isSuperAdmin) {
    return (
      <div className="max-w-3xl mx-auto rounded-3xl bg-white p-8 border border-slate-100 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Super Admin Only</h1>
        <p className="mt-2 text-slate-500">This page is only available to the Muhammad Campus super admin.</p>
        <button
          type="button"
          onClick={() => navigate(`/portal/dashboard/${campusId}`)}
          className="mt-6 rounded-xl bg-primary-700 px-5 py-3 font-bold text-white hover:bg-primary-800"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const campusCards = [
    { id: 'muhammad', name: 'Muhammad Campus', students: campusCounts.muhammad.students, teachers: campusCounts.muhammad.teachers, color: 'emerald' },
    { id: 'ayesha', name: 'Ayesha Siddiqua Campus', students: campusCounts.ayesha.students, teachers: campusCounts.ayesha.teachers, color: 'blue' },
    { id: 'baitul', name: 'Baitul Huffaz Campus', students: campusCounts.baitul.students, teachers: campusCounts.baitul.teachers, color: 'purple' }
  ];

  const openPasswordModal = (account: PortalAccount) => {
    setSelectedAccount(account);
    setDraftPassword(account.password);
    setShowPassword(false);
  };

  const savePassword = () => {
    if (!selectedAccount) return;
    setAccounts((prev) =>
      prev.map((account) =>
        account.campusId === selectedAccount.campusId
          ? { ...account, password: draftPassword }
          : account
      )
    );
    setSelectedAccount(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Super Admin Overview</h1>
        <p className="text-slate-500">All campuses, staff counts, student counts, and portal credentials.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="All Campuses" value={campuses.length} icon={Building2} />
        <Stat label="All Students" value={totalStudents} icon={Users} />
        <Stat label="All Teachers" value={totalTeachers} icon={GraduationCap} />
        <Stat label="Portal Accounts" value={accounts.length} icon={Shield} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {campusCards.map((campus) => (
          <div key={campus.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
              campus.color === 'emerald'
                ? 'bg-emerald-50 text-emerald-700'
                : campus.color === 'blue'
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-purple-50 text-purple-700'
            }`}>
              <Building2 size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{campus.name}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Students</p>
                <p className="text-2xl font-bold text-slate-900">{campus.students}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Teachers</p>
                <p className="text-2xl font-bold text-slate-900">{campus.teachers}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Students</h3>
          <div className="space-y-3">
            {recentStudents.length ? recentStudents.map((student) => (
              <div key={`${student.campusId}-${student.id}`} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{student.name}</p>
                    <p className="text-sm text-slate-500">Roll No: {student.rollNo} • Class {student.class}</p>
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">
                    {student.campusId}
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-sm text-slate-500">No live students found yet.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Teachers</h3>
          <div className="space-y-3">
            {recentTeachers.length ? recentTeachers.map((teacher) => (
              <div key={`${teacher.campusId}-${teacher.id}`} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{teacher.name}</p>
                    <p className="text-sm text-slate-500">{teacher.subject}</p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {teacher.campusId}
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-sm text-slate-500">No live teachers found yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">Portal Login Accounts</h3>
          <p className="text-sm text-slate-500">Passwords are masked by default and editable from here.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-sm text-slate-500">
                <th className="p-4 font-medium">Campus</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Password</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.campusId} className="border-b border-slate-50">
                  <td className="p-4 font-bold text-slate-900">{account.campusId}</td>
                  <td className="p-4 text-slate-600">{account.email}</td>
                  <td className="p-4 text-slate-600 flex items-center gap-2">
                    <KeyRound size={14} />
                    {'••••••••••'}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => openPasswordModal(account)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Change Password
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAccount &&
      <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedAccount(null)} />
          <div className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Change Password</h2>
                <p className="text-sm text-slate-500">{selectedAccount.email}</p>
              </div>
              <button type="button" onClick={() => setSelectedAccount(null)} className="text-slate-400 hover:text-slate-900">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={draftPassword}
                    onChange={(e) => setDraftPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-11 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-500">
                Password is hidden by default, but you can reveal it while editing.
              </p>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedAccount(null)}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100">
                Cancel
              </button>
              <button
                type="button"
                onClick={savePassword}
                className="flex-1 rounded-xl bg-primary-700 px-4 py-3 font-bold text-white hover:bg-primary-800 inline-flex items-center justify-center gap-2">
                <Save size={18} /> Save Password
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: number;
  icon: React.ElementType;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
          <Icon size={22} />
        </div>
      </div>
      <h3 className="text-3xl font-bold text-slate-900 mb-1">{value}</h3>
      <p className="text-slate-500 font-medium">{label}</p>
    </div>
  );
}
