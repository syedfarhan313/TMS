import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Mail, Building2, Eye, EyeOff } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getCampusAuth } from '../../lib/firebase';
import { toast } from 'sonner';
const campusDetails: Record<
  string,
  {
    name: string;
    color: string;
  }> =
{
  muhammad: {
    name: 'Muhammad Campus',
    color: 'bg-emerald-600'
  },
  ayesha: {
    name: 'Ayesha Siddiqua Campus',
    color: 'bg-blue-600'
  },
  baitul: {
    name: 'Baitul Huffaz Campus',
    color: 'bg-purple-600'
  }
};
export function Login() {
  const { campusId } = useParams<{
    campusId: string;
  }>();
  const navigate = useNavigate();
  const [email, setEmail] = useState('TMSSCHOOL1979@gmail.com');
  const [password, setPassword] = useState('Star21700@');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const campus =
  campusId && campusDetails[campusId] ?
  campusDetails[campusId] :
  campusDetails['muhammad'];
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const campusKey = (campusId || 'muhammad') as 'muhammad' | 'ayesha' | 'baitul';
    const auth = getCampusAuth(campusKey);

    if (!auth) {
      toast.error('Firebase auth is not configured for this campus yet.');
      setIsLoading(false);
      return;
    }

    signInWithEmailAndPassword(auth, email.trim(), password)
      .then(() => {
        toast.success('Login successful');
        navigate(`/portal/dashboard/${campusKey}`);
      })
      .catch(() => {
        toast.error('Invalid email or password');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-garamond">
      <div className="w-full max-w-md">
        <Link
          to="/portal"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-8 transition-colors font-medium">
          
          <ArrowLeft size={20} /> Back to Campuses
        </Link>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          
          <div className={`${campus.color} p-8 text-center text-white`}>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Building2 size={32} />
            </div>
            <h1 className="text-2xl font-bold mb-1">Welcome Back</h1>
            <p className="text-white/80 font-medium">Login to {campus.name}</p>
          </div>

          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="Enter your email" />
                  
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Lock size={20} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="Enter your password" />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full ${campus.color} hover:opacity-90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center shadow-md`}>
                
                {isLoading ?
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> :

                'Sign In'
                }
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>);

}
