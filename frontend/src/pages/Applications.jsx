import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  Search, Plus, Filter, MoreVertical, Edit2, Trash2, Eye,
  MapPin, IndianRupee, Building, Loader2, Calendar as CalendarIcon, Briefcase
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import ApplicationModal from '../components/ApplicationModal';

const STATUS_COLORS = {
  Saved: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  Applied: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
  Assessment: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Interview: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  Offer: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data } = await api.get('/applications');
      setApplications(data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await api.delete(`/applications/${id}`);
        setApplications(apps => apps.filter(app => app._id !== id));
        toast.success('Application deleted');
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter ? app.status === statusFilter : true;
    const matchesSource = sourceFilter ? app.source === sourceFilter : true;

    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Job Applications</h1>
          <p className="text-slate-400">Manage and track your job search journey.</p>
        </div>
        <Link
          to="/add-application"
          className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Application
        </Link>
      </div>

      <div className="bg-surface-dark border border-border-dark rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search company or job title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-background-dark border border-border-dark rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-48">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-background-dark border border-border-dark rounded-lg py-2 pl-10 pr-8 text-sm focus:outline-none focus:border-primary-500 transition-colors appearance-none text-slate-200"
            >
              <option value="">All Statuses</option>
              {Object.keys(STATUS_COLORS).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="relative flex-1 md:w-48">
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="w-full bg-background-dark border border-border-dark rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-primary-500 transition-colors appearance-none text-slate-200"
            >
              <option value="">All Sources</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Naukri">Naukri</option>
              <option value="Indeed">Indeed</option>
              <option value="Referral">Referral</option>
              <option value="Company Website">Company Website</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-16 text-slate-500 text-center px-4">
            <Briefcase className="w-16 h-16 mb-4 text-slate-600/50" />
            {applications.length === 0 ? (
              <>
                <h3 className="text-xl font-semibold text-slate-200 mb-2">Your job board is empty</h3>
                <p className="max-w-md mx-auto mb-6 text-slate-400">
                  Keep track of your job search journey. Add your first application to stay organized and boost your chances of landing that dream job!
                </p>
                <Link to="/add-application" className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors shadow-lg shadow-primary-500/20">
                  Add Your First Application
                </Link>
              </>
            ) : (
              <>
                <h3 className="text-lg font-medium text-slate-300 mb-2">No matches found</h3>
                <p className="text-slate-400">We couldn't find any applications matching your current search or filters.</p>
                <button
                  onClick={() => { setSearchTerm(''); setStatusFilter(''); setSourceFilter(''); }}
                  className="text-primary-500 hover:text-primary-400 hover:underline mt-4 font-medium transition-colors"
                >
                  Clear all filters
                </button>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-dark bg-background-dark/50">
                    <th className="py-4 px-6 font-medium text-slate-400 text-sm whitespace-nowrap">Company & Role</th>
                    <th className="py-4 px-6 font-medium text-slate-400 text-sm whitespace-nowrap">Status</th>
                    <th className="py-4 px-6 font-medium text-slate-400 text-sm whitespace-nowrap">Date Applied</th>
                    <th className="py-4 px-6 font-medium text-slate-400 text-sm whitespace-nowrap">Details</th>
                    <th className="py-4 px-6 font-medium text-slate-400 text-sm text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  {filteredApplications.map((app) => (
                    <tr key={app._id} className="hover:bg-background-dark/30 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center font-bold text-white shadow-sm shrink-0">
                            {app.companyName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-200">{app.jobTitle}</p>
                            <p className="text-sm text-slate-400 flex items-center gap-1">
                              <Building className="w-3 h-3 shrink-0" /> {app.companyName}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={clsx(
                          "px-3 py-1 text-xs font-medium rounded-full border whitespace-nowrap",
                          STATUS_COLORS[app.status] || "bg-slate-500/10 text-slate-500 border-slate-500/20"
                        )}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-slate-300 text-sm whitespace-nowrap">
                          <CalendarIcon className="w-4 h-4 text-slate-500 shrink-0" />
                          {format(new Date(app.appliedDate), 'MMM dd, yyyy')}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1 text-xs text-slate-400">
                          {app.location && (
                            <div className="flex items-center gap-1 whitespace-nowrap">
                              <MapPin className="w-3 h-3 shrink-0" /> {app.location} {app.jobType && `(${app.jobType})`}
                            </div>
                          )}
                          {app.salaryRange && (
                            <div className="flex items-center gap-1 whitespace-nowrap">
                              <IndianRupee className="w-3 h-3 shrink-0" /> {app.salaryRange}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => setSelectedApp(app)}
                            className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors" 
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <Link 
                            to={`/edit-application/${app._id}`}
                            className="p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded inline-flex transition-colors" 
                            title="Edit Application"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(app._id)}
                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                            title="Delete Application"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden flex flex-col divide-y divide-border-dark">
              {filteredApplications.map((app) => (
                <div key={app._id} className="p-4 flex flex-col gap-3 hover:bg-background-dark/20 transition-colors">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center font-bold text-white shadow-sm shrink-0">
                        {app.companyName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-200 line-clamp-1">{app.jobTitle}</p>
                        <p className="text-sm text-slate-400 flex items-center gap-1 line-clamp-1">
                          <Building className="w-3 h-3 shrink-0" /> {app.companyName}
                        </p>
                      </div>
                    </div>
                    <span className={clsx(
                      "px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full border whitespace-nowrap shrink-0 mt-1",
                      STATUS_COLORS[app.status] || "bg-slate-500/10 text-slate-500 border-slate-500/20"
                    )}>
                      {app.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-slate-400 mt-1">
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-3 h-3 text-slate-500 shrink-0" />
                      {format(new Date(app.appliedDate), 'MMM dd, yyyy')}
                    </div>
                    {app.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                        <span className="line-clamp-1">{app.location} {app.jobType && `(${app.jobType})`}</span>
                      </div>
                    )}
                    {app.salaryRange && (
                      <div className="flex items-center gap-1">
                        <IndianRupee className="w-3 h-3 text-slate-500 shrink-0" /> {app.salaryRange}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-2 pt-3 border-t border-border-dark/50">
                    <button 
                      onClick={() => setSelectedApp(app)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    <Link 
                      to={`/edit-application/${app._id}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(app._id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <ApplicationModal 
        application={selectedApp}
        onClose={() => setSelectedApp(null)}
      />
    </div>
  );
};

export default Applications;
