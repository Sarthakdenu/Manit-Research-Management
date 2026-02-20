import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FileText, Download, User, Calendar, Tag, MessageSquare, Trash2, Send, BookmarkPlus, BookmarkCheck, Users } from 'lucide-react';
import CollaborationModal from '../components/CollaborationModal';

export default function ReportDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [commenting, setCommenting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [collabOpen, setCollabOpen] = useState(false);

  useEffect(() => {
    api.get(`/reports/${id}`).then(res => {
      setReport(res.data);
      if (user) {
        api.get('/users/saved-reports').then(sr => {
          setSaved(sr.data.some(r => r._id === id));
        });
      }
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleDownload = async () => {
    window.open(`/api/reports/${id}/download`, '_blank');
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setCommenting(true);
    try {
      await api.post(`/reports/${id}/comments`, { text: comment });
      const res = await api.get(`/reports/${id}`);
      setReport(res.data);
      setComment('');
    } catch (err) {
      alert(err.response?.data?.message || 'Error posting comment');
    } finally {
      setCommenting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    await api.delete(`/reports/${id}/comments/${commentId}`);
    setReport(prev => ({ ...prev, comments: prev.comments.filter(c => c._id !== commentId) }));
  };

  const handleSave = async () => {
    await api.post(`/users/save-report/${id}`);
    setSaved(prev => !prev);
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;
  if (!report) return <div className="text-center py-20">Report not found</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText size={24} className="text-red-500" />
              </div>
              <div>
                <span className="tag-badge mb-2 block w-fit">{report.domain}</span>
                <h1 className="text-xl font-serif font-bold text-gray-900 leading-tight">{report.title}</h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
              <span className="flex items-center gap-1"><Calendar size={13} /> {report.year}</span>
              <span className="flex items-center gap-1"><Download size={13} /> {report.downloads} downloads</span>
              <span className="flex items-center gap-1"><MessageSquare size={13} /> {report.comments?.length} comments</span>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-4">{report.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {report.tags?.map(t => <span key={t} className="tag-badge">{t}</span>)}
            </div>

            <div className="flex gap-2 mt-5">
              <button onClick={handleDownload}
                className="btn-primary flex items-center gap-2 text-sm">
                <Download size={15} /> Download PDF
              </button>
              {user && user.role === 'student' && (
                <>
                  <button onClick={handleSave}
                    className={`btn-secondary flex items-center gap-2 text-sm ${saved ? 'text-yellow-600 border-yellow-400 bg-yellow-50' : ''}`}>
                    {saved ? <BookmarkCheck size={15} /> : <BookmarkPlus size={15} />}
                    {saved ? 'Saved' : 'Save'}
                  </button>
                  <button onClick={() => setCollabOpen(true)} className="btn-secondary flex items-center gap-2 text-sm">
                    <Users size={15} /> Collaborate
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Comments */}
          <div className="card p-6">
            <h2 className="font-serif font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare size={18} /> Comments ({report.comments?.length || 0})
            </h2>

            {user ? (
              <form onSubmit={handleComment} className="flex gap-2 mb-5">
                <input value={comment} onChange={e => setComment(e.target.value)}
                  className="input-field flex-1 text-sm" placeholder="Add a comment..." />
                <button type="submit" disabled={commenting || !comment.trim()} className="btn-primary px-3 disabled:opacity-50">
                  <Send size={15} />
                </button>
              </form>
            ) : (
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-500 text-center mb-5">
                <Link to="/login" className="text-primary-600 font-medium">Sign in</Link> to post a comment
              </div>
            )}

            <div className="space-y-4">
              {report.comments?.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-4">No comments yet. Be the first!</p>
              )}
              {report.comments?.map(c => (
                <div key={c._id} className="flex gap-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={14} className="text-primary-600" />
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-semibold text-gray-800">{c.userName}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
                        {user && user._id === c.user && (
                          <button onClick={() => handleDeleteComment(c._id)} className="text-gray-300 hover:text-red-400 transition-colors">
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Professor */}
          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Research Author</h3>
            <Link to={`/professors/${report.professor?._id}`} className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <User size={22} className="text-primary-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900 text-sm">{report.professor?.name}</div>
                <div className="text-xs text-gray-500">{report.professor?.designation}</div>
                <div className="text-xs text-gray-400">{report.professor?.department}</div>
              </div>
            </Link>
            {report.professor?.bio && (
              <p className="text-xs text-gray-500 mt-3 leading-relaxed line-clamp-3">{report.professor.bio}</p>
            )}
            {report.professor?.researchAreas?.length > 0 && (
              <div className="mt-3">
                <div className="text-xs font-medium text-gray-600 mb-1.5">Research Areas</div>
                <div className="flex flex-wrap gap-1">
                  {report.professor.researchAreas.map(a => <span key={a} className="tag-badge">{a}</span>)}
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <Tag size={15} /> Tags
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {report.tags?.map(t => <span key={t} className="tag-badge">{t}</span>)}
            </div>
          </div>
        </div>
      </div>

      {collabOpen && (
        <CollaborationModal
          professor={report.professor}
          report={report}
          onClose={() => setCollabOpen(false)}
        />
      )}
    </div>
  );
}
