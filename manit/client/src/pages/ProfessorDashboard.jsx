import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FileText, BookOpen, Users, BarChart2, Plus, Check, X, Download, Pencil, Trash2 } from 'lucide-react';

export default function ProfessorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [reports, setReports] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('reports');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users/dashboard-stats'),
      api.get('/reports/my-reports'),
      api.get('/blogs/my-blogs'),
      api.get('/collaborations?status=pending')
    ]).then(([statsRes, reportsRes, blogsRes, reqRes]) => {
      setStats(statsRes.data);
      setReports(reportsRes.data);
      setBlogs(blogsRes.data);
      setRequests(reqRes.data);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleRequest = async (id, status) => {
    await api.put(`/collaborations/${id}/respond`, { status });
    setRequests(prev => prev.filter(r => r._id !== id));
    setStats(prev => ({ ...prev, pendingRequests: prev.pendingRequests - 1 }));
  };

  const deleteReport = async (id) => {
    if (!confirm('Delete this report?')) return;
    await api.delete(`/reports/${id}`);
    setReports(prev => prev.filter(r => r._id !== id));
  };

  const deleteBlog = async (id) => {
    if (!confirm('Delete this blog?')) return;
    await api.delete(`/blogs/${id}`);
    setBlogs(prev => prev.filter(b => b._id !== id));
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;

  const TABS = [
    { id: 'reports', label: 'My Reports', icon: FileText, count: reports.length },
    { id: 'blogs', label: 'My Blogs', icon: BookOpen, count: blogs.length },
    { id: 'requests', label: 'Requests', icon: Users, count: requests.length, badge: true },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title">Welcome, {user.name.split(' ')[0]}</h1>
        <p className="text-gray-500 text-sm">{user.designation} · {user.department}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Reports', value: stats.reports || 0, icon: FileText, color: 'text-blue-600 bg-blue-50' },
          { label: 'Blogs', value: stats.blogs || 0, icon: BookOpen, color: 'text-green-600 bg-green-50' },
          { label: 'Pending Requests', value: stats.pendingRequests || 0, icon: Users, color: 'text-orange-600 bg-orange-50' },
          { label: 'Total Requests', value: stats.totalRequests || 0, icon: BarChart2, color: 'text-purple-600 bg-purple-50' },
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
        <Link to="/upload-report" className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={15} /> Upload Report
        </Link>
        <Link to="/blogs/new" className="btn-secondary flex items-center gap-2 text-sm">
          <Plus size={15} /> Write Blog
        </Link>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-5">
        <div className="flex gap-6">
          {TABS.map(({ id, label, icon: Icon, count, badge }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors -mb-px ${activeTab === id ? 'border-primary-600 text-primary-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              <Icon size={16} /> {label}
              <span className={`rounded-full text-xs px-2 py-0.5 ${badge && count > 0 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'reports' && (
        <div className="space-y-3">
          {reports.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <FileText size={40} className="mx-auto mb-2 opacity-30" />
              <p>No reports yet. <Link to="/upload-report" className="text-primary-600">Upload one</Link></p>
            </div>
          ) : reports.map(r => (
            <div key={r._id} className="card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-red-400" />
                </div>
                <div className="min-w-0">
                  <Link to={`/reports/${r._id}`} className="font-medium text-gray-900 text-sm hover:text-primary-700 truncate block">{r.title}</Link>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mt-0.5">
                    <span>{r.year}</span>
                    <span className="flex items-center gap-1"><Download size={11} /> {r.downloads}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => deleteReport(r._id)} className="text-gray-300 hover:text-red-500 transition-colors p-1.5">
                  <Trash2 size={15} />
                </button>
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
            <div key={b._id} className="card p-4 flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <Link to={`/blogs/${b._id}`} className="font-medium text-gray-900 text-sm hover:text-primary-700 block truncate">{b.title}</Link>
                <p className="text-xs text-gray-400 mt-0.5">{new Date(b.createdAt).toLocaleDateString()} · {b.readTime} min read</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Link to={`/blogs/${b._id}/edit`} className="text-gray-400 hover:text-primary-600 p-1.5"><Pencil size={15} /></Link>
                <button onClick={() => deleteBlog(b._id)} className="text-gray-300 hover:text-red-500 p-1.5"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-3">
          {requests.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <Users size={40} className="mx-auto mb-2 opacity-30" />
              <p>No pending collaboration requests</p>
            </div>
          ) : requests.map(req => (
            <div key={req._id} className="card p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900 text-sm">{req.student?.name}</span>
                    <span className="tag-badge">{req.student?.department}</span>
                  </div>
                  {req.report && <p className="text-xs text-gray-500 mb-2">Re: {req.report.title}</p>}
                  <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{req.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{new Date(req.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleRequest(req._id, 'accepted')}
                    className="flex items-center gap-1.5 bg-green-600 text-white text-xs px-3 py-1.5 rounded-md hover:bg-green-700">
                    <Check size={13} /> Accept
                  </button>
                  <button onClick={() => handleRequest(req._id, 'rejected')}
                    className="flex items-center gap-1.5 bg-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-md hover:bg-gray-300">
                    <X size={13} /> Decline
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
