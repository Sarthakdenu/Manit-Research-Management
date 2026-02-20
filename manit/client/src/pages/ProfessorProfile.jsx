import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { User, FileText, Download, Tag, Users, ArrowLeft } from 'lucide-react';
import CollaborationModal from '../components/CollaborationModal';

export default function ProfessorProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [collabOpen, setCollabOpen] = useState(false);

  useEffect(() => {
    api.get(`/users/professors/${id}`).then(res => setData(res.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;
  if (!data) return <div className="text-center py-20">Professor not found</div>;

  const { professor, reports } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/professors" className="text-primary-600 text-sm hover:text-primary-800 flex items-center gap-1 mb-5">
        <ArrowLeft size={15} /> Back to Faculty
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="space-y-5">
          <div className="card p-6 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={44} className="text-white" />
            </div>
            <h1 className="text-xl font-serif font-bold text-gray-900">{professor.name}</h1>
            <p className="text-primary-600 font-medium text-sm mt-1">{professor.designation}</p>
            <p className="text-gray-500 text-sm mt-0.5">{professor.department}</p>
            <div className="flex gap-2 justify-center mt-5">
              <span className="tag-badge-gold">{reports.length} reports</span>
            </div>
          </div>

          {professor.bio && (
            <div className="card p-5">
              <h3 className="font-semibold text-gray-900 text-sm mb-2">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{professor.bio}</p>
            </div>
          )}

          {professor.researchAreas?.length > 0 && (
            <div className="card p-5">
              <h3 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
                <Tag size={15} /> Research Areas
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {professor.researchAreas.map(a => <span key={a} className="tag-badge">{a}</span>)}
              </div>
            </div>
          )}

          {user && user.role === 'student' && (
            <button onClick={() => setCollabOpen(true)} className="btn-primary w-full flex items-center justify-center gap-2">
              <Users size={16} /> Request Collaboration
            </button>
          )}
        </div>

        {/* Reports */}
        <div className="lg:col-span-2">
          <h2 className="section-title mb-4">Research Publications</h2>
          {reports.length === 0 ? (
            <div className="card p-8 text-center text-gray-400">
              <FileText size={40} className="mx-auto mb-2 opacity-30" />
              <p>No reports published yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map(r => (
                <Link to={`/reports/${r._id}`} key={r._id} className="card p-5 block hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-red-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">{r.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5 line-clamp-1">{r.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {r.tags?.slice(0, 4).map(t => <span key={t} className="tag-badge">{t}</span>)}
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-xs text-gray-400 text-right">
                      <div>{r.year}</div>
                      <div className="flex items-center gap-1 mt-1"><Download size={11} /> {r.downloads}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {collabOpen && (
        <CollaborationModal
          professor={professor}
          onClose={() => setCollabOpen(false)}
        />
      )}
    </div>
  );
}
