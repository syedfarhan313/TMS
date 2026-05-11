import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SchoolLogo } from './SchoolLogo';
import { Seo } from './Seo';
import { socialLinks } from '../data/siteContent';
const navLinks = [
{
  name: 'Home',
  path: '/'
},
{
  name: 'About',
  path: '/about'
},
{
  name: 'Campuses',
  path: '/campuses'
},
{
  name: 'Gallery',
  path: '/gallery'
},
{
  name: 'Courses',
  path: '/courses'
},
{
  name: 'Admissions',
  path: '/admissions'
},
{
  name: 'News',
  path: '/news'
},
{
  name: 'Policies',
  dropdown: [
  {
    name: 'Fees Policy',
    path: '/fees'
  },
  {
    name: 'Leave Policy',
    path: '/leave'
  },
  {
    name: 'Rules',
    path: '/rules'
  },
  {
    name: 'Parent Instructions',
    path: '/parents'
  }]

},
{
  name: 'Contact',
  path: '/contact'
}];

export function PublicLayout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobilePolicyOpen, setMobilePolicyOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobilePolicyOpen(false);
  }, [location.pathname]);
  return (
    <div className="min-h-screen flex flex-col font-garamond">
      <Seo />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-2' : 'bg-transparent py-3'}`}>
        
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <SchoolLogo className="group-hover:opacity-95 transition-opacity" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
            <div key={link.name} className="relative group">
                {link.dropdown ?
              <button
                className="flex items-center gap-1 text-slate-700 hover:text-primary-700 font-medium transition-colors"
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}>
                
                    {link.name} <ChevronDown size={16} />
                    <AnimatePresence>
                      {activeDropdown === link.name &&
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: 10
                    }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 overflow-hidden">
                    
                          {link.dropdown.map((dropLink) =>
                    <Link
                      key={dropLink.path}
                      to={dropLink.path}
                      className="block px-4 py-2 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition-colors">
                      
                              {dropLink.name}
                            </Link>
                    )}
                        </motion.div>
                  }
                    </AnimatePresence>
                  </button> :

              <Link
                to={link.path}
                className={`text-slate-700 hover:text-primary-700 font-medium transition-colors ${location.pathname === link.path ? 'text-primary-700' : ''}`}>
                
                    {link.name}
                  </Link>
              }
              </div>
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/portal"
              className="bg-accent-400 hover:bg-accent-500 text-slate-900 font-bold py-2.5 px-6 rounded-full shadow-sm hover:shadow transition-all transform hover:-translate-y-0.5">
              
              Portal
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-slate-700 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen &&
          <motion.div
            initial={{
              opacity: 0,
              height: 0
            }}
            animate={{
              opacity: 1,
              height: 'auto'
            }}
            exit={{
              opacity: 0,
              height: 0
            }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden">
            
              <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                {navLinks.map((link) =>
              <div key={link.name}>
                    {link.dropdown ?
                <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => setMobilePolicyOpen((prev) => !prev)}
                          className="font-bold text-slate-900 flex items-center justify-between w-full">
                          <span>{link.name}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${mobilePolicyOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobilePolicyOpen &&
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0
                        }}
                        animate={{
                          opacity: 1,
                          height: 'auto'
                        }}
                        exit={{
                          opacity: 0,
                          height: 0
                        }}
                        className="pl-4 flex flex-col gap-2 border-l-2 border-slate-100 ml-2 overflow-hidden">
                        
                              {link.dropdown.map((dropLink) =>
                        <Link
                          key={dropLink.path}
                          to={dropLink.path}
                          className="text-slate-600">
                          
                                  {dropLink.name}
                                </Link>
                        )}
                            </motion.div>
                      }
                        </AnimatePresence>
                      </div> :

                <Link
                  to={link.path}
                  className="font-bold text-slate-900 block">
                  
                        {link.name}
                      </Link>
                }
                  </div>
              )}
                <div className="pt-4 border-t border-slate-100">
                  <Link
                  to="/portal"
                  className="bg-accent-400 text-slate-900 font-bold py-3 px-6 rounded-xl text-center block">
                  
                    Access Portal
                  </Link>
                </div>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </header>

      <main className="flex-grow pt-24">
        <Outlet />
      </main>

      <footer className="bg-primary-900 text-primary-50 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <SchoolLogo />
              </div>
              <p className="text-primary-200 mb-6 leading-relaxed">
                Nurturing minds since 1996. Providing complete education and
                strong character to shape the future of our nation.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/about"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/campuses"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Our Campuses
                  </Link>
                </li>
                <li>
                  <Link
                    to="/courses"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Courses & Classes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admissions"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Admissions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6">
                Policies & Rules
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/fees"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Fees Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/leave"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Leave Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/rules"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Student Rules
                  </Link>
                </li>
                <li>
                  <Link
                    to="/parents"
                    className="text-primary-200 hover:text-white transition-colors">
                    
                    Parent Instructions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
              <ul className="space-y-3 text-primary-200">
                <li>Tordher, Swabi KPK</li>
                <li>03149010049</li>
                <li>0938537100</li>
                <li>0938539100</li>
              </ul>
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((link) =>
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white hover:text-primary-900">
                  
                    {link.icon}
                  </a>
                )}
              </div>
              <div className="mt-6">
                <p className="text-primary-200 text-sm leading-relaxed max-w-sm">
                  Your information is handled with care and used only for secure school communication and access.
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-800 mt-12 pt-8 text-center text-primary-300 text-sm">
            <p>
              &copy; {new Date().getFullYear()} Tordher Model School. All rights
              reserved.
            </p>
            <p className="mt-2">
              Developed by Syed Muhammad Farh.
            </p>
          </div>
        </div>
      </footer>
    </div>);

}
