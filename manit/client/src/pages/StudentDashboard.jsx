import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FileText, BookOpen, Users, BarChart2, Bookmark, Clock, CheckCircle, XCircle, PenLine } from 'lucide-react';

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  accepted: 'bg-green-50 text-green-700 border-green-200',
  rejected: 'bg-red-50 text-red-700 border-red-200'
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [savedReports, setSavedReports] = useState([]);
  const [requests, setRequests] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState('saved');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users/dashboard-stats'),
      api.get('/users/saved-reports'),
      api.get('/collaborations'),
      api.get('/blogs/my-blogs')
    ]).then(([statsRes, savedRes, reqRes, blogsRes]) => {
      setStats(statsRes.data);
      setSavedReports(savedRes.data);
      setRequests(reqRes.data);
      setBlogs(blogsRes.data);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const unsaveReport = async (id) => {
    await api.post(`/users/save-report/${id}`);
    setSavedReports(prev => prev.filter(r => r._id !== id));
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;

  const TABS = [
    { id: 'saved', label: 'Saved Reports', icon: Bookmark, count: savedReports.length },
    { id: 'requests', label: 'My Requests', icon: Users, count: requests.length },
    { id: 'blogs', label: 'My Blogs', icon: BookOpen, count: blogs.length },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title">Welcome, {user.name.split(' ')[0]}</h1>
        <p className="text-gray-500 text-sm">Student · {user.department}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Saved Reports', value: stats.savedReports || 0, icon: Bookmark, color: 'text-blue-600 bg-blue-50' },
          { label: 'Sent Requests', value: stats.sentRequests || 0, icon: Users, color: 'text-green-600 bg-green-50' },
          { label: 'My Blogs', value: stats.blogs || 0, icon: BookOpen, color: 'text-purple-600 bg-purple-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-4">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <Icon size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 font-serif">{value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3 mb-6">
        <Link to="/reports" className="btn-primary flex items-center gap-2 text-sm">
          <FileText size={15} /> Browse Reports
        </Link>
        <Link to="/blogs/new" className="btn-secondary flex items-center gap-2 text-sm">
          <PenLine size={15} /> Write Blog
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-5">
        <div className="flex gap-6">
          {TABS.map(({ id, label, icon: Icon, count }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors -mb-px ${activeTab === id ? 'border-primary-600 text-primary-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              <Icon size={16} /> {label}
              <span className="bg-gray-100 text-gray-600 rounded-full text-xs px-2 py-0.5">{count}</span>
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'saved' && (
        <div className="space-y-3">
          {savedReports.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <Bookmark size={40} className="mx-auto mb-2 opacity-30" />
              <p>No saved reports. <Link to="/reports" className="text-primary-600">Explore reports</Link></p>
            </div>
          ) : savedReports.map(r => (
            <div key={r._id} className="card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-red-400" />
                </div>
                <div className="min-w-0">
                  <Link to={`/reports/${r._id}`} className="font-medium text-sm text-gray-900 hover:text-primary-700 block truncate">{r.title}</Link>
                  <p className="text-xs text-gray-400">{r.professor?.name} · {r.professor?.department}</p>
                </div>
              </div>
              <button onClick={() => unsaveReport(r._id)} className="text-gray-300 hover:text-red-400 p-1.5 transition-colors">
                <Bookmark size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-3">
          {requests.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <Users size={40} className="mx-auto mb-2 opacity-30" />
              <p>No collaboration requests sent yet</p>
            </div>
          ) : requests.map(req => (
            <div key={req._id} className={`card p-4 border ${STATUS_STYLES[req.status]}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{req.professor?.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize font-medium ${STATUS_STYLES[req.status]}`}>{req.status}</span>
                  </div>
                  {req.report && <p className="text-xs opacity-70">Re: {req.report.title}</p>}
                  <p className="text-xs opacity-70 mt-1">{new Date(req.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex-shrink-0">
                  {req.status === 'accepted' ? <CheckCircle size={20} className="text-green-500" />
                    : req.status === 'rejected' ? <XCircle size={20} className="text-red-400" />
                    : <Clock size={20} className="text-yellow-500" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'blogs' && (
        <div className="space-y-3">
          {blogs.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <BookOpen size={40} className="mx-auto mb-2 opacity-30" />
              <p>No blogs yet. <Link to="/blogs/new" className="text-primary-600">Write one</Link></p>
            </div>
          ) : blogs.map(b => (
            <div key={b._id} className="card p-4">
              <Link to={`/blogs/${b._id}`} className="font-medium text-gray-900 text-sm hover:text-primary-700 block">{b.title}</Link>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                <span>{new Date(b.createdAt).toLocaleDateString()}</span>
                <span>{b.readTime} min read</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
