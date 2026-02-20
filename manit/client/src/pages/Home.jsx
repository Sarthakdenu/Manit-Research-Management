import { Link } from 'react-router-dom';
import { BookOpen, FileText, Users, ArrowRight, Search, Microscope, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-primary-300 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium mb-6">
            <Microscope size={14} /> MANIT Bhopal — Research & Innovation Hub
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-5 leading-tight">
            Research That <span className="text-yellow-300">Connects</span>,<br />Knowledge That Grows
          </h1>
          <p className="text-lg text-primary-200 max-w-2xl mx-auto mb-10">
            A collaborative platform where MANIT professors and students unite to advance research,
            share discoveries, and build meaningful academic partnerships.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/reports" className="bg-white text-primary-800 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary-50 transition-colors flex items-center gap-2 justify-center">
              <FileText size={16} /> Explore Research
            </Link>
            {!user && (
              <Link to="/register" className="bg-transparent border border-white/60 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-white/10 transition-colors flex items-center gap-2 justify-center">
                <GraduationCap size={16} /> Join the Platform
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Research Reports', value: '200+', icon: FileText },
            { label: 'Faculty Members', value: '50+', icon: Users },
            { label: 'Domains Covered', value: '15+', icon: Microscope },
            { label: 'Student Collaborations', value: '120+', icon: GraduationCap },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="py-2">
              <div className="flex justify-center mb-1">
                <Icon size={22} className="text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-primary-800 font-serif">{value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-title">What You Can Do Here</h2>
          <p className="text-gray-500 mt-2">A complete ecosystem for academic research collaboration</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: FileText,
              title: 'Access Research Papers',
              desc: 'Browse and download research reports published by MANIT professors across all engineering disciplines.',
              link: '/reports',
              linkText: 'Browse Reports',
              color: 'bg-blue-50 text-blue-600'
            },
            {
              icon: Users,
              title: 'Connect with Professors',
              desc: 'Explore faculty profiles, learn about their research interests, and send collaboration requests.',
              link: '/professors',
              linkText: 'Find Professors',
              color: 'bg-green-50 text-green-600'
            },
            {
              icon: BookOpen,
              title: 'Read & Write Blogs',
              desc: 'Share your knowledge and insights with the academic community through well-crafted blog posts.',
              link: '/blogs',
              linkText: 'Explore Blogs',
              color: 'bg-purple-50 text-purple-600'
            },
          ].map(({ icon: Icon, title, desc, link, linkText, color }) => (
            <div key={title} className="card p-6 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon size={22} />
              </div>
              <h3 className="font-serif font-bold text-gray-900 text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
              <Link to={link} className="text-primary-600 text-sm font-medium hover:text-primary-800 flex items-center gap-1">
                {linkText} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA for non-logged in users */}
      {!user && (
        <section className="bg-primary-50 border-y border-primary-100">
          <div className="max-w-3xl mx-auto px-4 py-14 text-center">
            <h2 className="section-title text-primary-900">Ready to Collaborate?</h2>
            <p className="text-gray-600 mt-3 mb-8">Join the MANIT research community. Students can explore research and request collaborations. Professors can showcase their work and mentor students.</p>
            <div className="flex gap-3 justify-center">
              <Link to="/register?role=student" className="btn-primary px-6 py-2.5">I'm a Student</Link>
              <Link to="/register?role=professor" className="btn-secondary px-6 py-2.5">I'm a Professor</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
