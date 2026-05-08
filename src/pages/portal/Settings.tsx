import React, { useState } from 'react';
import { User, Building2, Shield, Save, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'TMSSCHOOL1979@gmail.com',
    phone: '+92 300 1234567',
  });
  const [passwordDraft, setPasswordDraft] = useState({
    currentPassword: 'Star21700@',
    newPassword: '',
    confirmPassword: ''
  });

  React.useEffect(() => {
    const storedProfile = localStorage.getItem('tms_admin_profile');
    if (storedProfile) {
      try {
        const parsed = JSON.parse(storedProfile) as typeof profile;
        setProfile(parsed);
      } catch {
        // ignore malformed storage
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('tms_admin_profile', JSON.stringify(profile));
    toast.success('Settings saved successfully');
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordDraft.newPassword !== passwordDraft.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    localStorage.setItem('tms_admin_password', passwordDraft.newPassword);
    toast.success('Password updated successfully');
  };
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
        <p className="text-slate-500">
          Manage your account and portal preferences.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 space-y-2">
          {[
          {
            id: 'profile',
            icon: User,
            label: 'My Profile'
          },
          {
            id: 'campus',
            icon: Building2,
            label: 'Campus Info'
          },
          {
            id: 'security',
            icon: Shield,
            label: 'Security'
          }].
          map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === tab.id ? 'bg-primary-700 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
            
              <tab.icon size={18} /> {tab.label}
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8">
          {activeTab === 'profile' &&
          <form onSubmit={handleSave} className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Profile Information
              </h2>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-2xl font-bold">
                  {profile.fullName.charAt(0).toUpperCase()}
                </div>
                <button
                type="button"
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors">
                
                  Change Avatar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-primary-700 text-white rounded-xl font-bold hover:bg-primary-800 transition-colors">
                
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </form>
          }

          {activeTab === 'security' &&
          <form onSubmit={handlePasswordSave} className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Change Password
              </h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={passwordDraft.currentPassword}
                      onChange={(e) => setPasswordDraft((prev) => ({ ...prev, currentPassword: e.target.value }))}
                      className="w-full px-4 py-2 pr-11 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-700">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    New Password
                  </label>
                  <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passwordDraft.newPassword}
                  onChange={(e) => setPasswordDraft((prev) => ({ ...prev, newPassword: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Confirm New Password
                  </label>
                  <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passwordDraft.confirmPassword}
                  onChange={(e) => setPasswordDraft((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 flex justify-start">
                <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-primary-700 text-white rounded-xl font-bold hover:bg-primary-800 transition-colors">
                
                  Update Password
                </button>
              </div>
            </form>
          }
          {activeTab === 'campus' &&
          <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Campus Information
              </h2>
              <p className="text-slate-500 mb-6">
                This information is managed by the Super Admin.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 opacity-70 pointer-events-none">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Campus Name
                  </label>
                  <input
                  type="text"
                  defaultValue="Muhammad Campus"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-slate-50"
                  readOnly />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Established
                  </label>
                  <input
                  type="text"
                  defaultValue="1996"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-slate-50"
                  readOnly />
                
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>);

}
