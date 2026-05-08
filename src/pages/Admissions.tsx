import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  Calendar,
  FileText,
  Users,
  CheckCircle2,
  ArrowRight,
  UserRound,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  GraduationCap,
  ClipboardList,
  School,
  Save,
  Printer,
  Download,
  ChevronLeft,
  CheckCircle2 } from
'lucide-react';
import { toast } from 'sonner';
import { getCampusFirestore } from '../lib/firebase';

const classOptions = ['Nursery', 'KG', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', 'Hifz'];
const campusOptions = [
  { label: 'Muhammad Campus', value: 'muhammad' },
  { label: 'Ayesha Siddiqua Campus', value: 'ayesha' },
  { label: 'Baitul Huffaz Campus', value: 'baitul' }
];

function getCampusLabel(campusId: string) {
  return campusOptions.find((campus) => campus.value === campusId)?.label || campusOptions[0].label;
}

function formatFieldLabel(key: string) {
  if (key === 'campusId') return 'Campus Id';
  if (key === 'submittedAtIso') return 'Submitted At ISO';
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase());
}

export function Admissions() {
  const storageKey = 'tms_admissions';
  const [form, setForm] = useState({
    studentName: '',
    fatherName: '',
    motherName: '',
    phone: '',
    email: '',
    address: '',
    classApplied: '1st',
    campus: 'muhammad',
    previousSchool: '',
    message: ''
  });
  const [submittedApplication, setSubmittedApplication] = useState<typeof form | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const submittedAt = useMemo(
    () => new Date().toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' }),
    [submittedApplication]
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const campusLabel = getCampusLabel(form.campus);
    const payload = {
      ...form,
      campus: campusLabel,
      campusId: form.campus,
      submittedAt: new Date().toISOString()
    };
    setSubmittedApplication(payload as typeof form);
    setShowThankYou(true);
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    localStorage.setItem(storageKey, JSON.stringify([payload, ...existing]));
    const db = getCampusFirestore(form.campus as 'muhammad' | 'ayesha' | 'baitul');
    try {
      if (db) {
        await addDoc(collection(db, 'admissions'), {
          ...payload,
          submittedAt: serverTimestamp(),
          submittedAtIso: payload.submittedAt
        });
      }
      toast.success('Admission application submitted successfully');
      setForm({
        studentName: '',
        fatherName: '',
        motherName: '',
        phone: '',
        email: '',
        address: '',
        classApplied: '1st',
        campus: 'muhammad',
        previousSchool: '',
        message: ''
      });
    } catch (error) {
      console.error('Failed to save admission application', error);
      toast.error('Could not save to Firestore. Your local receipt is still ready.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    setShowThankYou(false);
    setSubmittedApplication(null);
  };

  const handleDownload = () => {
    if (!submittedApplication) return;

    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Admission Application - ${submittedApplication.studentName || 'Student'}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 32px; color: #0f172a; background: #f8fafc; }
    .card { max-width: 900px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; overflow: hidden; }
    .header { padding: 28px; background: linear-gradient(90deg, #1d4ed8, #059669); color: white; }
    .header h1 { margin: 0; font-size: 30px; }
    .header p { margin: 8px 0 0; opacity: .9; }
    .body { padding: 28px; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .field { border: 1px solid #e2e8f0; border-radius: 16px; padding: 14px 16px; background: #fff; }
    .full { grid-column: 1 / -1; }
    .label { font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #64748b; margin-bottom: 6px; }
    .value { font-size: 16px; font-weight: 700; white-space: pre-wrap; word-break: break-word; }
    .footer { margin-top: 18px; color: #64748b; font-size: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>Admission Application</h1>
      <p>TMS School</p>
    </div>
    <div class="body">
      <div class="grid">
        ${Object.entries(submittedApplication)
              .map(([key, value]) => {
            const label = formatFieldLabel(key);
            const full = key === 'address' || key === 'message';
            return `<div class="field ${full ? 'full' : ''}">
              <div class="label">${label}</div>
              <div class="value">${String(value || '-')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')}</div>
            </div>`;
          })
          .join('')}
      </div>
      <div class="footer">Submitted on ${submittedAt}</div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `admission-application-${submittedApplication.studentName || 'student'}.html`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-10 pb-16 md:pb-24">
      <div className="bg-primary-900 text-white py-16 md:py-20 mb-12 md:mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-4xl md:text-6xl font-bold mb-6">
            Admissions
          </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="max-w-4xl mx-auto">
          {showThankYou && submittedApplication ? (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden p-8 md:p-12 text-center"
            >
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Thank you
              </h2>
              <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
                Your admission form has been submitted successfully. Our team will review your application and contact you soon.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-800 hover:bg-slate-50"
                >
                  <ChevronLeft size={18} />
                  Back to Form
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3 font-bold text-white hover:bg-primary-800"
                >
                  <Download size={18} />
                  Download Receipt
                </button>
              </div>
            </motion.div>
          ) : null}

          {!showThankYou && (
          <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-primary-700 to-emerald-600 text-white p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Admission Application
              </h2>
              <p className="text-primary-100">
                Complete the form and send your application.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field
                  icon={UserRound}
                  label="Student Name"
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  required
                />
                <Field
                  icon={UserRound}
                  label="Father Name"
                  name="fatherName"
                  value={form.fatherName}
                  onChange={handleChange}
                  placeholder="Enter father name"
                  required
                />
                <Field
                  icon={UserRound}
                  label="Mother Name"
                  name="motherName"
                  value={form.motherName}
                  onChange={handleChange}
                  placeholder="Enter mother name"
                />
                <Field
                  icon={Phone}
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  required
                />
                <Field
                  icon={Mail}
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="parent@email.com"
                />
                <Field
                  icon={MapPin}
                  label="Address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Full home address"
                />
                <SelectField
                  icon={BookOpen}
                  label="Class Applied For"
                  name="classApplied"
                  value={form.classApplied}
                  onChange={handleChange}
                  options={classOptions}
                />
                <SelectField
                  icon={GraduationCap}
                  label="Campus"
                  name="campus"
                  value={form.campus}
                  onChange={handleChange}
                  options={campusOptions.map((campus) => campus.label)}
                />
              </div>

              <Field
                icon={ClipboardList}
                label="Previous School"
                name="previousSchool"
                value={form.previousSchool}
                onChange={handleChange}
                placeholder="Name of previous school"
              />

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write any special request or notes..."
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-2">
                <p className="text-sm text-slate-500">
                  By submitting, you confirm the information is correct.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-full bg-primary-700 text-white font-bold hover:bg-primary-800 transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed">
                  <Save size={18} />
                  {isSubmitting ? 'Saving...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
          )}

          {submittedApplication &&
          <div
            id="admission-receipt"
            className="mt-10 bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden print:shadow-none print:border-slate-300">
            
              <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Submitted Application
                  </h2>
                  <p className="text-slate-300 text-sm mt-1">
                    Form data is preserved below in receipt format.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-slate-900 font-bold hover:bg-slate-100 transition-colors">
                    <Download size={18} />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-400 text-slate-950 font-bold hover:bg-emerald-300 transition-colors">
                    <Printer size={18} />
                    Print
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="border border-slate-200 rounded-3xl overflow-hidden">
                  <div className="bg-gradient-to-r from-primary-700 to-emerald-600 text-white p-6 md:p-8">
                    <p className="text-sm uppercase tracking-[0.2em] text-primary-100 font-bold mb-2">
                      TMS School Admission Form
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold">
                      Application Receipt
                    </h3>
                    <p className="text-primary-100 mt-2 text-sm">
                      Submitted on {submittedAt}
                    </p>
                  </div>

                  <div className="bg-white p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(submittedApplication).map(([key, value]) => {
                        const label = formatFieldLabel(key);
                        const full = key === 'address' || key === 'message';
                        return (
                          <div
                            key={key}
                            className={`rounded-2xl border border-slate-200 p-4 ${full ? 'md:col-span-2' : ''}`}>
                            
                            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">
                              {label}
                            </div>
                            <div className="text-slate-900 font-semibold whitespace-pre-wrap">
                              {value || '-'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>

      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false
}: {
  icon: React.ElementType;
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none"
        />
      </div>
    </div>
  );
}

function SelectField({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  options
}: {
  icon: React.ElementType;
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none bg-white">
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
