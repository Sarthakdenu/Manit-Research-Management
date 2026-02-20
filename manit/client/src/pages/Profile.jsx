import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { User, Save, CheckCircle } from 'lucide-react';

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electronics & Communication Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Information Technology',
  'Chemical Engineering',
  'Bio Technology'
];

export default function Profile() {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        department: user.department,
        designation: user.designation,
        bio: user.bio,
        researchAreas: user.researchAreas?.join(', ')
      });
    }
  }, [user]);

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess(false);
    try {
      await api.put('/users/profile', data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="section-title">My Profile</h1>
        <p className="text-gray-500 text-sm">Update your account information</p>
      </div>

      {/* Profile Header */}
      <div className="card p-5 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-200 to-primary-400 rounded-full flex items-center justify-center">
          <User size={30} className="text-white" />
        </div>
        <div>
          <div className="font-serif font-bold text-gray-900 text-lg">{user?.name}</div>
          <div className="text-sm text-primary-600">{user?.email}</div>
          <div className="text-xs text-gray-400 capitalize mt-0.5">{user?.role}</div>
        </div>
      </div>

      <div className="card p-6">
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-5 flex items-center gap-2 text-green-700 text-sm">
            <CheckCircle size={16} /> Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
            <input {...register('name', { required: true })} className="input-field" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
            <select {...register('department')} className="input-field">
              <option value="">Select Department</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {user?.role === 'professor' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Designation</label>
                <select {...register('designation')} className="input-field">
                  <option value="">Select Designation</option>
                  <option value="Professor">Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Research Areas <span className="text-gray-400 font-normal">(comma separated)</span>
                </label>
                <input {...register('researchAreas')} className="input-field"
                  placeholder="Machine Learning, Deep Learning, NLP" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
                <textarea {...register('bio')} className="input-field resize-none" rows={4}
                  placeholder="Tell students about your research background..." />
              </div>
            </>
          )}

          <button type="submit" disabled={loading}
            className="btn-primary flex items-center gap-2 px-6 disabled:opacity-60">
            {loading ? <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> : <Save size={15} />}
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
