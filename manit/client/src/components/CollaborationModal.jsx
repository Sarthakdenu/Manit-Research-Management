import { useState } from 'react';
import api from '../services/api';
import { X, Send, Users } from 'lucide-react';

export default function CollaborationModal({ professor, report, onClose }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    setError('');
    try {
      await api.post('/collaborations', {
        professorId: professor._id,
        reportId: report?._id,
        message
      });
      setSuccess(true);
      setTimeout(onClose, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-serif font-bold text-gray-900 flex items-center gap-2">
            <Users size={18} className="text-primary-600" /> Request Collaboration
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {success ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Send size={24} className="text-green-600" />
              </div>
              <p className="text-green-700 font-medium">Request sent successfully!</p>
              <p className="text-gray-500 text-sm mt-1">Prof. {professor.name} will review your request.</p>
            </div>
          ) : (
            <>
              <div className="bg-gray-50 rounded-lg p-3 mb-4 text-sm">
                <p className="text-gray-600"><span className="font-medium">To:</span> {professor.name}</p>
                {report && <p className="text-gray-500 text-xs mt-0.5">Regarding: {report.title}</p>}
              </div>
              {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
              <form onSubmit={handleSubmit}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="input-field resize-none"
                  rows={5}
                  placeholder="Introduce yourself and explain your interest in collaborating on this research..."
                  required
                />
                <div className="flex gap-2 mt-4">
                  <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading ? <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> : <Send size={14} />}
                    Send Request
                  </button>
                  <button type="button" onClick={onClose} className="btn-secondary px-4">Cancel</button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
