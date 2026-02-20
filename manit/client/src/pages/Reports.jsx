import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, FileText, Download, Tag, Calendar, Filter } from 'lucide-react';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [domain, setDomain] = useState('');
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (selectedTags.length) params.set('tags', selectedTags.join(','));
      if (domain) params.set('domain', domain);
      params.set('sort', sort);
      params.set('page', page);
      params.set('limit', 12);
      const res = await api.get(`/reports?${params}`);
      setReports(res.data.reports);
      setTotalPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, [search, selectedTags, domain, sort, page]);

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      setSelectedTags(prev => [...new Set([...prev, tagInput.trim().toLowerCase()])]);
      setTagInput('');
      setPage(1);
    }
  };

  const removeTag = (t) => setSelectedTags(prev => prev.filter(x => x !== t));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">Research Reports</h1>
        <p className="text-gray-500">Explore research publications from MANIT faculty</p>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="grid md:grid-cols-3 gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input-field pl-9"
              placeholder="Search reports..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div className="relative">
            <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input-field pl-9"
              placeholder="Add tag filter (press Enter)"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
          </div>
          <div className="flex gap-2">
            <input
              className="input-field flex-1"
              placeholder="Filter by domain"
              value={domain}
              onChange={e => { setDomain(e.target.value); setPage(1); }}
            />
            <select className="input-field w-36" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="latest">Latest</option>
              <option value="popular">Popular</option>
            </select>
          </div>
        </div>

        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedTags.map(t => (
              <span key={t} className="tag-badge flex items-center gap-1 cursor-pointer" onClick={() => removeTag(t)}>
                {t} ×
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div>
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FileText size={48} className="mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">No reports found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reports.map(report => (
            <Link to={`/reports/${report._id}`} key={report._id} className="card p-5 hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={20} className="text-red-500" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-primary-700 transition-colors">
                    {report.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {report.professor?.name} · {report.professor?.department}
                  </p>
                </div>
              </div>

              <p className="text-xs text-gray-600 line-clamp-2 mb-3">{report.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {report.tags?.slice(0, 3).map(t => <span key={t} className="tag-badge">{t}</span>)}
                {report.tags?.length > 3 && <span className="tag-badge">+{report.tags.length - 3}</span>}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-100">
                <span className="flex items-center gap-1"><Calendar size={12} /> {report.year}</span>
                <span className="flex items-center gap-1"><Download size={12} /> {report.downloads} downloads</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-md text-sm font-medium transition-colors ${p === page ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-400'}`}>
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
