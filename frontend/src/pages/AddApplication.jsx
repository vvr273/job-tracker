import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import {
  Building, Briefcase, Calendar, MapPin, IndianRupee, Globe,
  FileText, Clock, Save, ArrowLeft, Loader2
} from 'lucide-react';
import { toast } from 'react-toastify';

const AddApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!id);

  const [formData, setFormData] = useState({
    companyName: '',
    jobTitle: '',
    appliedDate: new Date().toISOString().split('T')[0],
    status: 'Applied',
    jobDescription: '',
    location: '',
    jobType: '',
    salaryRange: '',
    source: '',
    deadline: '',
    followUpDate: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (id) {
      const fetchApplication = async () => {
        try {
          const { data } = await api.get(`/applications/${id}`);
          setFormData({
            ...data,
            appliedDate: data.appliedDate ? new Date(data.appliedDate).toISOString().split('T')[0] : '',
            deadline: data.deadline ? new Date(data.deadline).toISOString().split('T')[0] : '',
            followUpDate: data.followUpDate ? new Date(data.followUpDate).toISOString().split('T')[0] : '',
          });
        } catch (error) {
          toast.error('Failed to fetch application details');
          navigate('/applications');
        } finally {
          setIsLoading(false);
        }
      };
      fetchApplication();
    }
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (id) {
        await api.put(`/applications/${id}`, formData);
        toast.success('Application updated successfully');
      } else {
        await api.post('/applications', formData);
        toast.success('Application saved successfully');
      }
      navigate('/applications');
    } catch (error) {
      toast.error(`Failed to ${id ? 'update' : 'save'} application`);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link
          to="/applications"
          className="p-2 bg-surface-dark border border-border-dark rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">{id ? 'Edit Application' : 'Add New Application'}</h1>
          <p className="text-slate-400">{id ? 'Update your application details.' : 'Track a new job opportunity.'}</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64 bg-surface-dark border border-border-dark rounded-xl">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      ) : (
      <form onSubmit={handleSubmit} className="bg-surface-dark border border-border-dark rounded-xl p-6 md:p-8 space-y-8">

        {/* Required Info Section */}
        <div>
          <h3 className="text-lg font-semibold text-white border-b border-border-dark pb-3 mb-5 flex items-center gap-2">
            <span className="w-2 h-6 bg-primary-500 rounded-full"></span>
            Essential Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-400" /> Company Name *
              </label>
              <input
                type="text"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="e.g. Google"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-slate-400" /> Job Title *
              </label>
              <input
                type="text"
                name="jobTitle"
                required
                value={formData.jobTitle}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="e.g. Frontend Engineer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Applied Date *
              </label>
              <input
                type="date"
                name="appliedDate"
                required
                value={formData.appliedDate}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors [color-scheme:dark]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" /> Current Status *
              </label>
              <select
                name="status"
                required
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors appearance-none"
              >
                <option value="Saved">Saved</option>
                <option value="Applied">Applied</option>
                <option value="Assessment">Assessment</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Optional Job Details */}
        <div>
          <h3 className="text-lg font-semibold text-white border-b border-border-dark pb-3 mb-5 flex items-center gap-2 mt-8">
            <span className="w-2 h-6 bg-purple-500 rounded-full"></span>
            Job Details (Optional)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" /> Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="e.g. San Francisco, CA"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-400" /> Job Type
              </label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors appearance-none"
              >
                <option value="">Select Type</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-slate-400" /> Salary Range
              </label>
              <input
                type="text"
                name="salaryRange"
                value={formData.salaryRange}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="e.g. ₹120k - ₹150k"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-400" /> Source
              </label>
              <select
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors appearance-none"
              >
                <option value="">Select Source</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="Indeed">Indeed</option>
                <option value="Referral">Referral</option>
                <option value="Company Website">Company Website</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Deadline
              </label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors [color-scheme:dark]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Follow-up Date
              </label>
              <input
                type="date"
                name="followUpDate"
                value={formData.followUpDate}
                onChange={handleChange}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors [color-scheme:dark]"
              />
            </div>
          </div>
        </div>

        {/* Long Text Sections */}
        <div>
          <h3 className="text-lg font-semibold text-white border-b border-border-dark pb-3 mb-5 flex items-center gap-2 mt-8">
            <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
            Descriptions & Notes
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" /> Job Description
              </label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                rows={5}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors resize-y"
                placeholder="Paste the full job description here... (Useful for AI Matching)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" /> Personal Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors resize-y"
                placeholder="Any specific thoughts, interview questions asked, or things to remember..."
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border-dark flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 px-6 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                {id ? 'Update Application' : 'Save Application'}
              </>
            )}
          </button>
        </div>

      </form>
      )}
    </div>
  );
};

export default AddApplication;
