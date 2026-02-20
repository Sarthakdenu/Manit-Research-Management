import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Menu, X, BookOpen, GraduationCap, FileText, Users, LayoutDashboard, LogOut, User, PenLine } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Banner */}
      <div className="bg-manit-blue text-white text-xs py-1 px-4 text-center">
        Maulana Azad National Institute of Technology, Bhopal — एक राष्ट्रीय प्रौद्योगिकी संस्थान
      </div>

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-700 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-white" size={22} />
              </div>
              <div>
                <div className="text-primary-900 font-serif font-bold text-sm leading-tight">MANIT Research</div>
                <div className="text-gray-500 text-xs leading-tight">Collaboration System</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
              <Link to="/reports" className="hover:text-primary-700 flex items-center gap-1.5 transition-colors">
                <FileText size={16} /> Reports
              </Link>
              <Link to="/blogs" className="hover:text-primary-700 flex items-center gap-1.5 transition-colors">
                <BookOpen size={16} /> Blogs
              </Link>
              <Link to="/professors" className="hover:text-primary-700 flex items-center gap-1.5 transition-colors">
                <Users size={16} /> Professors
              </Link>
            </div>

            {/* Auth Actions */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-3">
                  {user.role === 'professor' && (
                    <Link to="/upload-report" className="btn-primary flex items-center gap-1.5 text-xs">
                      <FileText size={14} /> Upload Report
                    </Link>
                  )}
                  <Link to="/blogs/new" className="btn-secondary flex items-center gap-1.5 text-xs">
                    <PenLine size={14} /> Write Blog
                  </Link>
                  <Link to="/dashboard" className="flex items-center gap-1.5 text-primary-700 hover:text-primary-900 text-sm font-medium">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <div className="relative group">
                    <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary-700">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <User size={16} className="text-primary-700" />
                      </div>
                      <span className="hidden lg:block font-medium">{user.name.split(' ')[0]}</span>
                    </button>
                    <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-50">
                      <Link to="/profile" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-t-lg">
                        My Profile
                      </Link>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-b-lg flex items-center gap-2">
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" className="btn-secondary">Sign In</Link>
                  <Link to="/register" className="btn-primary">Register</Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-3">
            <Link to="/reports" className="block text-sm text-gray-700 py-1.5" onClick={() => setMenuOpen(false)}>Reports</Link>
            <Link to="/blogs" className="block text-sm text-gray-700 py-1.5" onClick={() => setMenuOpen(false)}>Blogs</Link>
            <Link to="/professors" className="block text-sm text-gray-700 py-1.5" onClick={() => setMenuOpen(false)}>Professors</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="block text-sm text-gray-700 py-1.5" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <Link to="/profile" className="block text-sm text-gray-700 py-1.5" onClick={() => setMenuOpen(false)}>Profile</Link>
                <button onClick={handleLogout} className="text-sm text-red-600 py-1.5">Logout</button>
              </>
            ) : (
              <div className="flex gap-2 pt-1">
                <Link to="/login" className="btn-secondary text-xs" onClick={() => setMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn-primary text-xs" onClick={() => setMenuOpen(false)}>Register</Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary-950 text-gray-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-white font-serif font-bold text-lg mb-2">MANIT Research</div>
              <p className="text-sm text-gray-400">A collaborative platform for research at Maulana Azad National Institute of Technology, Bhopal.</p>
            </div>
            <div>
              <div className="text-white font-semibold text-sm mb-3">Quick Links</div>
              <div className="space-y-1.5 text-sm">
                <Link to="/reports" className="block hover:text-white transition-colors">Research Reports</Link>
                <Link to="/blogs" className="block hover:text-white transition-colors">Blogs</Link>
                <Link to="/professors" className="block hover:text-white transition-colors">Faculty</Link>
              </div>
            </div>
            <div>
              <div className="text-white font-semibold text-sm mb-3">Contact</div>
              <p className="text-sm text-gray-400">Link Road Number 3, Near Kali Mata Mandir, Bhopal, Madhya Pradesh 462003</p>
            </div>
          </div>
          <div className="border-t border-primary-800 mt-6 pt-6 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} MANIT Bhopal — Research Collaboration System
          </div>
        </div>
      </footer>
    </div>
  );
}
