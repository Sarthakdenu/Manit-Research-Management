import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

export default function UploadReport() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const selectedFile = watch('file');

  const onSubmit = async (data) => {
    setError('');
    if (!data.file || !data.file[0]) return setError('Please select a PDF file');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', data.file[0]);
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('tags', data.tags);
      formData.append('year', data.year);
      formData.append('domain', data.domain);

      const res = await api.post('/reports', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate(`/reports/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title flex items-center gap-2"><Upload size={22} /> Upload Research Report</h1>
        <p className="text-gray-500 text-sm">Share your research with the MANIT community</p>
      </div>

      <div className="card p-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-5 flex items-center gap-2 text-red-700 text-sm">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
            <input {...register('title', { required: 'Title is required' })} className="input-field"
              placeholder="Research paper title..." />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
            <textarea {...register('description', { required: 'Description is required' })}
              className="input-field resize-none" rows={4}
              placeholder="Brief abstract or description of the research..." />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Domain</label>
              <input {...register('domain')} className="input-field" placeholder="e.g. Machine Learning" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Year</label>
              <input type="number" {...register('year')} className="input-field"
                placeholder={new Date().getFullYear()} min="1990" max={new Date().getFullYear()} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tags <span className="text-gray-400 font-normal">(comma separated)</span>
            </label>
            <input {...register('tags')} className="input-field"
              placeholder="AI, Machine Learning, Neural Networks" />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">PDF File *</label>
            <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${selectedFile?.[0] ? 'border-primary-400 bg-primary-50' : 'border-gray-300 hover:border-gray-400'}`}>
              <input type="file" accept=".pdf" {...register('file')} className="hidden" id="file-input" />
              <label htmlFor="file-input" className="cursor-pointer">
                {selectedFile?.[0] ? (
                  <div className="text-primary-700">
                    <FileText size={32} className="mx-auto mb-2" />
                    <p className="font-medium text-sm">{selectedFile[0].name}</p>
                    <p className="text-xs text-gray-500">{(selectedFile[0].size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <div className="text-gray-500">
                    <Upload size={32} className="mx-auto mb-2 text-gray-300" />
                    <p className="text-sm font-medium">Click to select PDF</p>
                    <p className="text-xs mt-1">Maximum file size: 20MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading}
              className="btn-primary flex items-center gap-2 px-6 disabled:opacity-60">
              {loading ? <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> : <Upload size={15} />}
              {loading ? 'Uploading...' : 'Upload Report'}
            </button>
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
