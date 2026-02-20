import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import { PenLine, Save } from 'lucide-react';

export default function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/blogs/${id}`).then(res => {
        setValue('title', res.data.title);
        setValue('content', res.data.content);
        setValue('tags', res.data.tags?.join(', ') || '');
      });
    }
  }, [id]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/blogs/${id}`, data);
      } else {
        const res = await api.post('/blogs', data);
        navigate(`/blogs/${res.data._id}`);
        return;
      }
      navigate(`/blogs/${id}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving blog');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title flex items-center gap-2">
          <PenLine size={22} /> {isEdit ? 'Edit Blog' : 'Write New Blog'}
        </h1>
        <p className="text-gray-500 text-sm">Share your knowledge with the MANIT community</p>
      </div>

      <div className="card p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
            <input {...register('title', { required: 'Title is required' })}
              className="input-field text-lg" placeholder="An interesting title for your article..." />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tags <span className="text-gray-400 font-normal">(comma separated)</span>
            </label>
            <input {...register('tags')} className="input-field"
              placeholder="machine learning, research, deep learning" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Content *</label>
            <textarea {...register('content', { required: 'Content is required', minLength: { value: 100, message: 'At least 100 characters' } })}
              className="input-field resize-none font-mono text-sm" rows={20}
              placeholder="Write your article here..." />
            {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading}
              className="btn-primary flex items-center gap-2 px-6 disabled:opacity-60">
              {loading ? <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> : <Save size={15} />}
              {loading ? 'Saving...' : (isEdit ? 'Update Blog' : 'Publish Blog')}
            </button>
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
