import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { User, Clock, ArrowLeft, Pencil, Trash2 } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/blogs/${id}`).then(res => setBlog(res.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this blog?')) return;
    await api.delete(`/blogs/${id}`);
    navigate('/blogs');
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-700"></div></div>;
  if (!blog) return <div className="text-center py-20">Blog not found</div>;

  const isAuthor = user && user._id === blog.author._id;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/blogs" className="text-primary-600 text-sm hover:text-primary-800 flex items-center gap-1 mb-6">
        <ArrowLeft size={15} /> Back to Blogs
      </Link>

      <article>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {blog.tags?.map(t => <span key={t} className="tag-badge">{t}</span>)}
        </div>

        <h1 className="text-3xl font-serif font-bold text-gray-900 leading-tight mb-4">{blog.title}</h1>

        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <User size={18} className="text-primary-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-800">{blog.author.name}</div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="capitalize text-primary-500">{blog.author.role}</span>
                <span>{blog.author.department}</span>
                <span className="flex items-center gap-1"><Clock size={11} /> {blog.readTime} min read</span>
                <span>{new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
          </div>

          {isAuthor && (
            <div className="flex gap-2">
              <Link to={`/blogs/${id}/edit`} className="btn-secondary text-xs flex items-center gap-1 px-3 py-1.5">
                <Pencil size={13} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn-danger text-xs flex items-center gap-1 px-3 py-1.5">
                <Trash2 size={13} /> Delete
              </button>
            </div>
          )}
        </div>

        <div className="prose prose-gray max-w-none text-gray-700 text-sm leading-7 whitespace-pre-wrap">
          {blog.content}
        </div>
      </article>
    </div>
  );
}
