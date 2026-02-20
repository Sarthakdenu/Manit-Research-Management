import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { GraduationCap, AlertCircle } from 'lucide-react';

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electronics & Communication Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Information Technology',
  'Chemical Engineering',
  'Bio Technology',
  'Mathematics',
  'Physics',
  'Chemistry'
];

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const role = watch('role', searchParams.get('role') || 'student');

  const onSubmit = async (data) => {
    setError('');
    setLoading(true);
    try {
      const user = await authRegister(data);
      navigate(user.role === 'professor' ? '/dashboard/professor' : '/dashboard/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">Join the MANIT Research Collaboration System</p>
        </div>

        <div className="card p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-5 flex items-center gap-2 text-red-700 text-sm">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Role Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">I am a</label>
              <div className="grid grid-cols-2 gap-2">
                {['student', 'professor'].map(r => (
                  <label key={r} className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${role === r ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                    <input type="radio" value={r} {...register('role')} defaultChecked={r === (searchParams.get('role') || 'student')} className="hidden" />
                    <span className="text-sm font-medium capitalize">{r}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                <input {...register('name', { required: 'Name is required' })} className="input-field" placeholder="Dr. Rajesh Kumar" />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                <input type="email" {...register('email', { required: 'Email is required' })} className="input-field" placeholder="you@manit.ac.in" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password *</label>
              <input type="password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} className="input-field" placeholder="••••••••" />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
              <select {...register('department')} className="input-field">
                <option value="">Select Department</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {role === 'professor' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Designation</label>
                  <select {...register('designation')} className="input-field">
                    <option value="">Select Designation</option>
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
                    <option value="Visiting Professor">Visiting Professor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Research Areas <span className="text-gray-400 font-normal">(comma separated)</span></label>
                  <input {...register('researchAreas')} className="input-field" placeholder="Machine Learning, Computer Vision, NLP" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
                  <textarea {...register('bio')} className="input-field resize-none" rows={3} placeholder="Brief introduction about your research..." />
                </div>
              </>
            )}

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-2.5 justify-center flex items-center gap-2 disabled:opacity-60 mt-2">
              {loading ? <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> : null}
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-medium hover:text-primary-800">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
