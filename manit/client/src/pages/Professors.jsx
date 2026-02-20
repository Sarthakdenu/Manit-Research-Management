import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, User, BookOpen, Microscope, ArrowRight } from 'lucide-react';

const DEPARTMENTS = ['All', 'Computer Science & Engineering', 'Electronics & Communication Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering'];

export default function Professors() {
  const [professors, setProfessors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');

  const fetchProfessors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (dept && dept !== 'All') params.set('department', dept);
      const res = await api.get(`/users/professors?${params}`);
      setProfessors(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProfessors(); }, [search, dept]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">Faculty Directory</h1>
        <p className="text-gray-500">Connect with MANIT's research-active faculty members</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input-field pl-9" placeholder="Search by name..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field sm:w-64" value={dept} onChange={e => setDept(e.target.value)}>
          {DEPARTMENTS.map(d => <option key={d} value={d === 'All' ? '' : d}>{d}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>
      ) : professors.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <User size={48} className="mx-auto mb-3 opacity-30" />
          <p>No professors found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {professors.map(p => (
            <div key={p._id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <User size={26} className="text-primary-600" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-gray-900 text-sm">{p.name}</h3>
                  <p className="text-xs text-primary-600 font-medium">{p.designation}</p>
                  <p className="text-xs text-gray-500 truncate">{p.department}</p>
                </div>
              </div>

              {p.bio && <p className="text-xs text-gray-600 line-clamp-2 mb-3">{p.bio}</p>}

              {p.researchAreas?.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {p.researchAreas.slice(0, 3).map(a => <span key={a} className="tag-badge">{a}</span>)}
                  {p.researchAreas.length > 3 && <span className="tag-badge">+{p.researchAreas.length - 3}</span>}
                </div>
              )}

              <Link to={`/professors/${p._id}`}
                className="flex items-center justify-between text-sm text-primary-600 font-medium hover:text-primary-800 pt-3 border-t border-gray-100">
                View Profile <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
