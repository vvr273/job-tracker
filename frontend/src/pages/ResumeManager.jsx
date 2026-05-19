import { useState, useEffect } from 'react';
import api from '../services/api';
import { UploadCloud, FileText, Trash2, Download, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ResumeManager = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get('/resumes');
      setResumes(data);
    } catch (error) {
      toast.error('Failed to fetch resumes');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      return toast.error('Please upload a PDF file');
    }

    const formData = new FormData();
    formData.append('resume', file);

    setUploading(true);
    try {
      const { data } = await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResumes([data, ...resumes]);
      toast.success('Resume uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload resume. Make sure Cloudinary keys are set.');
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await api.delete(`/resumes/${id}`);
        setResumes(resumes.filter(r => r._id !== id));
        toast.success('Resume deleted');
      } catch (error) {
        toast.error('Failed to delete resume');
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white">Resume Manager</h1>
        <p className="text-slate-400">Upload and manage your resumes for AI matching.</p>
      </div>

      <div className="bg-surface-dark border border-border-dark rounded-xl p-8 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-primary-500/10 rounded-full flex items-center justify-center mb-4 border border-primary-500/20">
          <UploadCloud className="w-8 h-8 text-primary-500" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Upload New Resume</h3>
        <p className="text-sm text-slate-400 max-w-md mb-6">
          Upload your resume in PDF format. We'll use this to match your skills with job descriptions using AI.
        </p>

        <label className="relative cursor-pointer bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors overflow-hidden">
          {uploading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Uploading...
            </span>
          ) : (
            'Choose PDF File'
          )}
          <input
            type="file"
            accept=".pdf"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileUpload}
            disabled={uploading}
          />
        </label>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Your Uploaded Resumes</h3>

        {loading ? (
          <div className="flex justify-center p-8">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        ) : resumes.length === 0 ? (
          <div className="bg-surface-dark border border-border-dark rounded-xl p-8 text-center text-slate-500">
            No resumes uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map(resume => (
              <div key={resume._id} className="bg-surface-dark border border-border-dark rounded-xl p-5 group hover:border-primary-500/50 transition-colors relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>

                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-background-dark rounded-lg">
                    <FileText className="w-6 h-6 text-primary-400" />
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={resume.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-surface-hover rounded transition-colors"
                      title="View PDF"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => handleDelete(resume._id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h4 className="font-semibold text-slate-200 truncate pr-4 mb-1" title={resume.resumeName}>
                  {resume.resumeName}
                </h4>
                <p className="text-xs text-slate-500">
                  Uploaded {format(new Date(resume.createdAt), 'MMM dd, yyyy')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeManager;
