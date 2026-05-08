import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  CreditCard,
  TrendingUp,
  Download,
  Plus,
  ChevronDown } from
'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell } from
'recharts';
import { toast } from 'sonner';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';

type AdmissionRecord = {
  id?: string;
  studentName: string;
  classApplied: string;
  campus: string;
  campusId?: string;
  submittedAt: string;
  submittedAtIso?: string;
};
const feeData = [
{
  name: 'Jan',
  collected: 400000,
  due: 24000
},
{
  name: 'Feb',
  collected: 300000,
  due: 13980
},
{
  name: 'Mar',
  collected: 200000,
  due: 98000
},
{
  name: 'Apr',
  collected: 278000,
  due: 39080
},
{
  name: 'May',
  collected: 189000,
  due: 48000
},
{
  name: 'Jun',
  collected: 239000,
  due: 38000
}];

const campusComparisonData = [
{
  name: 'Muhammad',
  students: 450,
  teachers: 25
},
{
  name: 'Ayesha',
  students: 150,
  teachers: 10
},
{
  name: 'Baitul Huffaz',
  students: 100,
  teachers: 8
}];

const COLORS = ['#15803d', '#2563eb', '#9333ea'];
const recentAdmissions = [
  { name: 'Class 9', value: 4 },
  { name: 'Class 10', value: 3 },
  { name: 'Class 11', value: 2 },
  { name: 'Class 12', value: 1 }
];
export function Dashboard() {
  const { campusId } = useParams<{
    campusId: string;
  }>();
  const navigate = useNavigate();
  const isSuperAdmin = campusId === 'muhammad';
  const [recentRecords, setRecentRecords] = useState<AdmissionRecord[]>([]);

  useEffect(() => {
    const campusKey = (campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul';
    const db = getCampusFirestore(campusKey);
    if (!db) return;
    const admissionsQuery = query(collection(db, 'admissions'), orderBy('submittedAt', 'desc'));
    return onSnapshot(admissionsQuery, (snapshot) => {
      setRecentRecords(
        snapshot.docs.map((doc) => {
          const data = doc.data() as AdmissionRecord;
          return {
            id: doc.id,
            ...data,
            submittedAt: data.submittedAtIso || data.submittedAt || new Date().toISOString()
          };
        })
      );
    });
  }, [campusId]);

  const recentAdmissionCards = useMemo(() => {
    const campusKey = campusId || 'muhammad';
    const filtered =
      campusKey === 'muhammad'
        ? recentRecords
        : recentRecords.filter((record) => record.campusId === campusKey);
    return filtered.slice(0, 4);
  }, [campusId, recentRecords]);
  const stats = isSuperAdmin ?
  [
  {
    label: 'Total Students (All)',
    value: '700',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    label: 'Total Teachers',
    value: '43',
    icon: GraduationCap,
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  },
  {
    label: 'Total Fees Collected',
    value: 'Rs. 1.2M',
    icon: CreditCard,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    label: 'Overall Growth',
    value: '+12%',
    icon: TrendingUp,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }] :

  [
  {
    label: 'Campus Students',
    value: campusId === 'ayesha' ? '150' : '100',
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    label: 'Campus Teachers',
    value: campusId === 'ayesha' ? '10' : '8',
    icon: GraduationCap,
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  },
  {
    label: 'Fees Collected',
    value: 'Rs. 350K',
    icon: CreditCard,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    label: 'Fee Status',
    value: '94%',
    icon: TrendingUp,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }];

  const handleExport = () => {
    const rows = [
      ['Metric', 'Value'],
      ...stats.map((stat) => [stat.label, String(stat.value)])
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dashboard-report-${campusId || 'campus'}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Report exported successfully');
  };
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-slate-500">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <button
            onClick={handleExport}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition-colors shadow-sm">
            
            <Download size={18} /> Export
          </button>
          <button
            onClick={() =>
            navigate(`/portal/dashboard/${campusId}/students?new=true`)
            }
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm">
            
            <Plus size={18} /> Add Student
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, i) =>
        <div
          key={i}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon size={24} />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">
              {stat.value}
            </h3>
            <p className="text-slate-500 font-medium">{stat.label}</p>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Fee Collection Overview
          </h3>
          <div className="h-64 lg:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={feeData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <Tooltip
                  cursor={{
                    fill: '#f1f5f9'
                  }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                <Bar
                  dataKey="collected"
                  name="Collected (Rs)"
                  fill="#15803d"
                  radius={[4, 4, 0, 0]} />
                
                <Bar
                  dataKey="due"
                  name="Due (Rs)"
                  fill="#fbbf24"
                  radius={[4, 4, 0, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart / Super Admin Specific */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            {isSuperAdmin ? 'Students per Campus' : 'Fee Trend'}
          </h3>
          <div className="h-64 lg:h-80 w-full">
            {isSuperAdmin ?
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                  data={campusComparisonData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="students">
                  
                    {campusComparisonData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                  </Pie>
                  <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                </PieChart>
              </ResponsiveContainer> :

            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={feeData}>
                  <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                  <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                  <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  domain={[80, 100]} />
                
                  <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                  <Line
                  type="monotone"
                  dataKey="due"
                  name="Fee Trend"
                  stroke="#15803d"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    strokeWidth: 2
                  }} />
                
                </LineChart>
              </ResponsiveContainer>
            }
          </div>
          {isSuperAdmin &&
          <div className="flex flex-wrap justify-center gap-4 mt-4">
              {campusComparisonData.map((entry, index) =>
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-slate-600">
              
                  <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: COLORS[index]
                }} />
              
                  {entry.name}
                </div>
            )}
            </div>
          }
        </div>
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Recent Admissions
          </h3>
          <div className="space-y-4">
            {recentAdmissionCards.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-200 text-slate-500 text-sm">
                No live admissions yet.
              </div>
            ) : (
              recentAdmissionCards.map((record, i) => (
                <div
                  key={record.id || `${record.studentName}-${i}`}
                  className="flex items-center justify-between p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold flex-shrink-0">
                      {record.studentName?.charAt(0) || 'S'}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 truncate">
                        {record.studentName}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-500 truncate">
                        Class {record.classApplied} • {record.campus}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 sm:px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full flex-shrink-0">
                    Live
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Admissions Chart
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={recentAdmissions}
                margin={{
                  top: 10,
                  right: 10,
                  left: -10,
                  bottom: 0
                }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="value" name="Admissions" fill="#15803d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>);

}
