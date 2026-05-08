import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CreditCard, Download, Plus, CalendarDays } from 'lucide-react';
import { toast } from 'sonner';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { getCampusFirestore } from '../../lib/firebase';

type StudentDoc = {
  id: string;
  name: string;
  rollNo: string;
  class: string;
  campusId: string;
  feeStatus?: 'paid' | 'due' | 'unpaid';
  feePaid?: number;
  feeDue?: number;
  feeHistory?: Array<{
    month: string;
    paid: number;
    due: number;
    status: 'paid' | 'due' | 'unpaid';
  }>;
};

type TransactionDoc = {
  id: string;
  studentName: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
};

export function Fees() {
  const { campusId } = useParams<{
    campusId: string;
  }>();
  const [students, setStudents] = useState<StudentDoc[]>([]);
  const [transactions, setTransactions] = useState<TransactionDoc[]>([]);
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [quickView, setQuickView] = useState('all');

  useEffect(() => {
    const db = getCampusFirestore((campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul');
    if (!db) return;

    const studentsQuery = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const transactionsQuery = query(collection(db, 'transactions'), orderBy('createdAt', 'desc'));

    const unsubStudents = onSnapshot(studentsQuery, (snapshot) => {
      setStudents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as StudentDoc)));
    });

    const unsubTransactions = onSnapshot(transactionsQuery, (snapshot) => {
      setTransactions(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as TransactionDoc)));
    });

    return () => {
      unsubStudents();
      unsubTransactions();
    };
  }, [campusId]);

  const classOptions = useMemo(
    () => Array.from(new Set(students.map((student) => student.class).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    [students]
  );

  const filteredStudents = useMemo(
    () =>
      students.filter((student) => {
        const term = search.trim().toLowerCase();
        const matchesSearch =
          !term ||
          student.name.toLowerCase().includes(term) ||
          student.rollNo.toLowerCase().includes(term) ||
          student.class.toLowerCase().includes(term);
        const matchesClass = !selectedClass || student.class === selectedClass;
        return matchesSearch && matchesClass;
      }),
    [search, selectedClass, students]
  );

  const feeHistoryRows = useMemo(
    () =>
      filteredStudents.flatMap((student) =>
        (student.feeHistory || []).map((record) => ({
          studentName: student.name,
          rollNo: student.rollNo,
          className: student.class,
          campusId: student.campusId,
          ...record
        }))
      ),
    [filteredStudents]
  );

  const visibleFeeRows = useMemo(
    () =>
      feeHistoryRows.filter((record) => {
        if (quickView === 'paid') return record.status === 'paid';
        if (quickView === 'due') return record.status === 'due';
        if (quickView === 'overdue') return record.status !== 'paid';
        return true;
      }),
    [feeHistoryRows, quickView]
  );

  const totalCollected = visibleFeeRows.reduce((sum, record) => sum + record.paid, 0);
  const totalDue = visibleFeeRows.reduce((sum, record) => sum + record.due, 0);
  const overdueCount = visibleFeeRows.filter((record) => record.status !== 'paid').length;
  const handleRecordPayment = () => {
    toast.info('Record Payment modal opened');
  };
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fee Management</h1>
          <p className="text-slate-500">
            Track collections, dues, transaction history, and monthly fee records.
          </p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => toast.success('Exported to Excel')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition-colors shadow-sm">
            
            <Download size={18} /> Export
          </button>
          <button
            onClick={handleRecordPayment}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 font-medium transition-colors shadow-sm">
            
            <Plus size={18} /> Record Payment
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Search Student
          </label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll no, or class"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Filter by Class
          </label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">All Classes</option>
            {classOptions.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Quick View
          </label>
          <select
            value={quickView}
            onChange={(e) => setQuickView(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="all">All Records</option>
            <option value="paid">Paid Only</option>
            <option value="due">Due Only</option>
            <option value="overdue">Overdue Only</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[
          {
            label: 'Total Expected',
          value: `Rs. ${totalCollected + totalDue}`,
          color: 'text-blue-600',
          bg: 'bg-blue-50'
        },
        {
          label: 'Total Collected',
          value: `Rs. ${totalCollected}`,
          color: 'text-emerald-600',
          bg: 'bg-emerald-50'
        },
        {
          label: 'Total Due',
          value: `Rs. ${totalDue}`,
          color: 'text-amber-600',
          bg: 'bg-amber-50'
        },
        {
          label: 'Overdue Students',
          value: String(overdueCount),
          color: 'text-red-600',
          bg: 'bg-red-50'
        }].
        map((stat, i) =>
        <div
          key={i}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          
            <h3 className="text-2xl font-bold text-slate-900 mb-1">
              {stat.value}
            </h3>
            <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">
            Monthly Fee Ledger
          </h3>
          <div className="text-sm text-slate-500">
            Showing {visibleFeeRows.length} matching records
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100 text-slate-500 text-sm">
                <th className="p-4 font-medium">Month</th>
                <th className="p-4 font-medium">Student Name</th>
                <th className="p-4 font-medium">Roll No</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Due</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleFeeRows.length ? visibleFeeRows.map((record) =>
              <tr
                key={`${record.rollNo}-${record.month}`}
                className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                
                  <td className="p-4 text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={14} />
                      {record.month}
                    </div>
                  </td>
                  <td className="p-4 font-bold text-slate-900">
                    {record.studentName}
                  </td>
                  <td className="p-4 text-slate-600">{record.rollNo}</td>
                  <td className="p-4 font-bold text-slate-900">
                    Rs. {record.paid}
                  </td>
                  <td className="p-4 font-bold text-slate-900">
                    Rs. {record.due}
                  </td>
                  <td className="p-4">
                    <span
                    className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${record.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : record.status === 'due' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                    
                      {record.status}
                    </span>
                  </td>
                  <td className="p-4 text-right" />
                </tr>
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No live fee records found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-900">
            Transaction History
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100 text-slate-500 text-sm">
                <th className="p-4 font-medium">Transaction ID</th>
                <th className="p-4 font-medium">Student Name</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length ? transactions.map((trx) => (
                <tr key={trx.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-500 font-mono text-sm">{trx.id}</td>
                  <td className="p-4 font-bold text-slate-900">{trx.studentName}</td>
                  <td className="p-4 text-slate-600">{trx.date}</td>
                  <td className="p-4 font-bold text-slate-900">Rs. {trx.amount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${trx.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : trx.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {trx.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No live transactions found in Firestore yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}
