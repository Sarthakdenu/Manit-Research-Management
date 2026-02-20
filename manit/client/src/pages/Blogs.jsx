import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Clock, User, PenLine, Tag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Blogs() {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (selectedTags.length) params.set('tags', selectedTags.join(','));
      params.set('page', page);
      const res = await api.get(`/blogs?${params}`);
      setBlogs(res.data.blogs);
      setTotalPages(res.data.pages);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBlogs(); }, [search, selectedTags, page]);

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      setSelectedTags(prev => [...new Set([...prev, tagInput.trim().toLowerCase()])]);
      setTagInput('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="section-title">Academic Blog</h1>
          <p className="text-gray-500">Insights and perspectives from the MANIT community</p>
        </div>
        {user && (
          <Link to="/blogs/new" className="btn-primary flex items-center gap-2">
            <PenLine size={15} /> Write Article
          </Link>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input-field pl-9" placeholder="Search blogs..."
            value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="relative sm:w-64">
          <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input-field pl-9" placeholder="Filter by tag (Enter)"
            value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} />
        </div>
      </div>

      {selectedTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedTags.map(t => (
            <span key={t} className="tag-badge cursor-pointer" onClick={() => setSelectedTags(prev => prev.filter(x => x !== t))}>
              {t} ×
            </span>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No blogs found</div>
      ) : (
        <div className="space-y-5">
          {blogs.map(blog => (
            <Link to={`/blogs/${blog._id}`} key={blog._id} className="card p-6 block hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="font-serif font-bold text-gray-900 text-lg group-hover:text-primary-700 transition-colors mb-1">
                    {blog.title}
                  </h2>
                  <p className="text-gray-500 text-sm line-clamp-2">{blog.content}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {blog.tags?.slice(0, 4).map(t => <span key={t} className="tag-badge">{t}</span>)}
                  </div>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><User size={12} /> {blog.author?.name} · <span className="capitalize text-primary-500">{blog.author?.role}</span></span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {blog.readTime} min read</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-md text-sm font-medium ${p === page ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-400'}`}>
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
