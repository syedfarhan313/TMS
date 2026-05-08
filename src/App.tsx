import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
// Layouts
import { PublicLayout } from './components/PublicLayout';
import { PortalLayout } from './components/PortalLayout';
// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { Campuses } from './pages/Campuses';
import { Courses } from './pages/Courses';
import { Admissions } from './pages/Admissions';
import { News } from './pages/News';
import { FeesPolicy, LeavePolicy, Rules, Parents } from './pages/Policies';
import { Contact } from './pages/Contact';
// Portal Pages
import { CampusSelection } from './pages/portal/CampusSelection';
import { Login } from './pages/portal/Login';
import { Dashboard } from './pages/portal/Dashboard';
import { Classes } from './pages/portal/Classes';
import { Students } from './pages/portal/Students';
import { Teachers } from './pages/portal/Teachers';
import { Fees } from './pages/portal/Fees';
import { News as PortalNews } from './pages/portal/News';
import { Admissions as PortalAdmissions } from './pages/portal/Admissions';
import { Settings } from './pages/portal/Settings';
import { SuperAdminOverview } from './pages/portal/SuperAdminOverview';
export function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/campuses" element={<Campuses />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/news" element={<News />} />
          <Route path="/fees" element={<FeesPolicy />} />
          <Route path="/leave" element={<LeavePolicy />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/parents" element={<Parents />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Portal Routes */}
        <Route path="/portal" element={<CampusSelection />} />
        <Route path="/portal/login/:campusId" element={<Login />} />

        <Route path="/portal/dashboard/:campusId" element={<PortalLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="overview" element={<SuperAdminOverview />} />
          <Route path="admissions" element={<PortalAdmissions />} />
          <Route path="news" element={<PortalNews />} />
          <Route path="classes" element={<Classes />} />
          <Route path="students" element={<Students />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="fees" element={<Fees />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>);

}
