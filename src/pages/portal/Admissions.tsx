import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ClipboardList, Users, GraduationCap, CalendarDays, Building2, ArrowLeft, Download, Printer, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import { collection, onSnapshot, orderBy, query, deleteDoc, doc } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';

type AdmissionRecord = {
  id?: string;
  studentName: string;
  fatherName: string;
  motherName: string;
  phone: string;
  email: string;
  address: string;
  classApplied: string;
  campus: string;
  campusId?: string;
  previousSchool: string;
  message: string;
  submittedAt: string;
  submittedAtIso?: string;
};

const COLORS = ['#15803d', '#2563eb', '#7c3aed'];
const seedAdmissions: AdmissionRecord[] = [
  {
    studentName: 'Ali Khan',
    fatherName: 'Ahmed Khan',
    motherName: 'Fatima Khan',
    phone: '0300-1234567',
    email: 'ali@example.com',
    address: 'Muhammad Campus Area',
    classApplied: '10th',
    campus: 'Muhammad Campus',
    previousSchool: 'Al-Huda School',
    message: 'Interested in morning shift',
    submittedAt: new Date('2026-05-01T09:00:00').toISOString()
  },
  {
    studentName: 'Sara Ahmed',
    fatherName: 'Asif Ahmed',
    motherName: 'Nida Ahmed',
    phone: '0301-2223344',
    email: 'sara@example.com',
    address: 'Ayesha Campus Area',
    classApplied: '8th',
    campus: 'Ayesha Siddiqua Campus',
    previousSchool: 'City School',
    message: 'Transfer student',
    submittedAt: new Date('2026-05-02T11:30:00').toISOString()
  },
  {
    studentName: 'Usman Tariq',
    fatherName: 'Tariq Mehmood',
    motherName: 'Sana Tariq',
    phone: '0333-9876543',
    email: 'usman@example.com',
    address: 'Baitul Huffaz Area',
    classApplied: 'Hifz',
    campus: 'Baitul Huffaz Campus',
    previousSchool: 'Madrasah Noor',
    message: 'Wants Hifz admission',
    submittedAt: new Date('2026-05-03T14:15:00').toISOString()
  },
  {
    studentName: 'Fatima Noor',
    fatherName: 'Noor Muhammad',
    motherName: 'Ayesha Noor',
    phone: '0321-1122334',
    email: 'fatima@example.com',
    address: 'Muhammad Campus Area',
    classApplied: '9th',
    campus: 'Muhammad Campus',
    previousSchool: 'Sunrise School',
    message: 'New enrollment',
    submittedAt: new Date('2026-05-04T10:20:00').toISOString()
  }
];

export function Admissions() {
  const { campusId } = useParams<{ campusId: string }>();
  const [records, setRecords] = useState<AdmissionRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<AdmissionRecord | null>(null);

  useEffect(() => {
    const campusKey = (campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul';
    const db = getCampusFirestore(campusKey);
    if (!db) {
      const stored = JSON.parse(localStorage.getItem('tms_admissions') || '[]') as AdmissionRecord[];
      setRecords(stored.length ? stored : seedAdmissions);
      return;
    }

    const admissionsQuery = query(collection(db, 'admissions'), orderBy('submittedAt', 'desc'));
    return onSnapshot(admissionsQuery, (snapshot) => {
      const liveRecords = snapshot.docs.map((doc) => {
        const data = doc.data() as AdmissionRecord;
        return {
          id: doc.id,
          ...data,
          submittedAt: data.submittedAtIso || data.submittedAt || new Date().toISOString(),
        };
      });
      setRecords(liveRecords.length ? liveRecords : seedAdmissions);
    });
  }, [campusId]);

  const campusRecords = useMemo(() => {
    if (campusId === 'muhammad') return records;
    if (campusId === 'ayesha') return records.filter((r) => r.campusId === 'ayesha' || r.campus === 'Ayesha Siddiqua Campus');
    return records.filter((r) => r.campusId === 'baitul' || r.campus === 'Baitul Huffaz Campus');
  }, [campusId, records]);

  const byCampus = useMemo(() => {
    const map = [
      { name: 'Muhammad', value: records.filter((r) => r.campusId === 'muhammad' || r.campus === 'Muhammad Campus').length },
      { name: 'Ayesha', value: records.filter((r) => r.campusId === 'ayesha' || r.campus === 'Ayesha Siddiqua Campus').length },
      { name: 'Baitul', value: records.filter((r) => r.campusId === 'baitul' || r.campus === 'Baitul Huffaz Campus').length }
    ];
    return map.filter((item) => item.value > 0);
  }, [records]);

  const byClass = useMemo(() => {
    const counts: Record<string, number> = {};
    campusRecords.forEach((record) => {
      counts[record.classApplied] = (counts[record.classApplied] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [campusRecords]);

  const stats = [
    { label: 'Total Admissions', value: records.length, icon: ClipboardList },
    { label: 'Campus View', value: campusRecords.length, icon: Building2 },
    { label: 'Active Classes', value: byClass.length, icon: GraduationCap },
    { label: 'Unique Parents', value: new Set(campusRecords.map((r) => r.phone)).size, icon: Users }
  ];
  const hasLiveSubmissions = records.length > 0;

  const selectedRecordDisplay = useMemo(() => {
    if (!selectedRecord) return null;
    return {
      ...selectedRecord,
      submittedAtText: new Date(selectedRecord.submittedAt).toLocaleString()
    };
  }, [selectedRecord]);

  const handlePrint = () => window.print();

  const handleDownload = () => {
    if (!selectedRecordDisplay) return;
    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Admission Detail - ${selectedRecordDisplay.studentName}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 32px; background: #f8fafc; color: #0f172a; }
    .wrap { max-width: 900px; margin: 0 auto; background: #fff; border-radius: 24px; overflow: hidden; border: 1px solid #e2e8f0; }
    .head { background: linear-gradient(90deg, #1d4ed8, #059669); color: white; padding: 28px; }
    .head h1 { margin: 0; font-size: 30px; }
    .body { padding: 28px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .item { border: 1px solid #e2e8f0; border-radius: 16px; padding: 14px 16px; }
    .full { grid-column: 1 / -1; }
    .label { font-size: 12px; text-transform: uppercase; letter-spacing: .14em; color: #64748b; margin-bottom: 6px; }
    .value { font-size: 16px; font-weight: 700; white-space: pre-wrap; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head">
      <h1>Admission Detail</h1>
      <p>TMS School</p>
    </div>
    <div class="body">
      ${Object.entries(selectedRecordDisplay)
        .filter(([key]) => key !== 'id')
        .map(([key, value]) => {
          const full = key === 'address' || key === 'message';
          return `<div class="item ${full ? 'full' : ''}">
            <div class="label">${key}</div>
            <div class="value">${String(value ?? '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
          </div>`;
        }).join('')}
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `admission-detail-${selectedRecordDisplay.studentName}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAdmission = async (recordId: string, studentName: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the admission record for "${studentName}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
      if (!db) return;

      await deleteDoc(doc(db, 'admissions', recordId));
      setRecords((prev) => prev.filter((r) => r.id !== recordId));
      setSelectedRecord(null);
      toast.success(`Admission record for "${studentName}" deleted successfully`);
    } catch (error) {
      toast.error('Failed to delete admission record');
      console.error('Delete error:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admissions</h1>
        <p className="text-slate-500">New admissions, class trends, and submitted form records.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
                <stat.icon size={22} />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
            <p className="text-slate-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Admissions by Class</h3>
          {!byClass.length &&
          <div className="h-80 flex items-center justify-center text-slate-500">
              No class data available.
            </div>
          }
          {!!byClass.length &&
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byClass}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#15803d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          }
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Admissions by Campus</h3>
          {!byCampus.length &&
          <div className="h-80 flex items-center justify-center text-slate-500">
              No campus data available.
            </div>
          }
          {!!byCampus.length &&
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCampus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={5}>
                  {byCampus.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          }
        </div>
      </div>

      {selectedRecordDisplay ? (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden">
          <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/15 mb-4"
              >
                <ArrowLeft size={16} />
                Back
              </button>
              <h2 className="text-2xl md:text-4xl font-bold">{selectedRecordDisplay.studentName}</h2>
              <p className="text-slate-300 mt-2">Complete admission record for {selectedRecordDisplay.campus}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-900 hover:bg-slate-100"
              >
                <Download size={18} />
                Download
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
              >
                <Printer size={18} />
                Print
              </button>
            </div>
          </div>
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(selectedRecordDisplay)
                .filter(([key]) => key !== 'id')
                .map(([key, value]) => {
                  const full = key === 'address' || key === 'message';
                  return (
                    <div key={key} className={`rounded-2xl border border-slate-200 p-4 ${full ? 'md:col-span-2' : ''}`}>
                      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">
                        {key}
                      </div>
                      <div className="text-slate-900 font-semibold whitespace-pre-wrap">
                        {String(value ?? '-')}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Applications</h3>
            <span className="text-sm text-slate-500">{campusRecords.length} records</span>
          </div>
          {!hasLiveSubmissions && (
            <div className="px-6 pt-4 text-sm text-amber-700">
              Showing seeded demo data until live submissions are added from the public admissions form.
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-sm text-slate-500">
                  <th className="p-4 font-medium">Student</th>
                  <th className="p-4 font-medium">Class</th>
                  <th className="p-4 font-medium">Campus</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">Submitted</th>
                  <th className="p-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {campusRecords.length === 0 ? (
                  <tr>
                    <td className="p-6 text-slate-500" colSpan={5}>
                      No admissions submitted yet.
                    </td>
                  </tr>
                ) : (
                  campusRecords.map((record, index) => (
                    <tr
                      key={`${record.studentName}-${index}`}
                      className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer"
                      onClick={() => setSelectedRecord(record)}
                    >
                      <td className="p-4 font-bold text-slate-900">{record.studentName}</td>
                      <td className="p-4 text-slate-600">{record.classApplied}</td>
                      <td className="p-4 text-slate-600">{record.campus}</td>
                      <td className="p-4 text-slate-600">{record.phone}</td>
                      <td className="p-4 text-slate-600 flex items-center gap-2">
                        <CalendarDays size={14} />
                        {new Date(record.submittedAt).toLocaleString()}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAdmission(record.id || '', record.studentName);
                          }}
                          className="flex items-center gap-1 px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors text-sm font-medium"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
