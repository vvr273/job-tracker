import { X, Building, Briefcase, Calendar, MapPin, IndianRupee, Globe, FileText, Clock } from 'lucide-react';
import { format } from 'date-fns';
import clsx from 'clsx';

const STATUS_COLORS = {
  Saved: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  Applied: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
  Assessment: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Interview: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  Offer: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const ApplicationModal = ({ application, onClose }) => {
  if (!application) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-surface-dark border border-border-dark rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-border-dark bg-surface-dark/95 backdrop-blur">
          <div>
            <h2 className="text-xl font-bold text-white pr-8">{application.jobTitle}</h2>
            <p className="text-slate-400 flex items-center gap-1.5 mt-1">
              <Building className="w-4 h-4" /> {application.companyName}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-background-dark rounded-lg transition-colors absolute right-4 top-4"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Status and Key Dates */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-background-dark p-4 rounded-lg border border-border-dark">
              <p className="text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wider">Status</p>
              <span className={clsx(
                "px-2.5 py-1 text-xs font-semibold rounded-full border whitespace-nowrap inline-block",
                STATUS_COLORS[application.status] || "bg-slate-500/10 text-slate-500 border-slate-500/20"
              )}>
                {application.status}
              </span>
            </div>
            <div className="bg-background-dark p-4 rounded-lg border border-border-dark">
              <p className="text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3.5 h-3.5"/> Applied</p>
              <p className="text-sm text-slate-200 font-medium">
                {application.appliedDate ? format(new Date(application.appliedDate), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div className="bg-background-dark p-4 rounded-lg border border-border-dark">
              <p className="text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3.5 h-3.5"/> Follow Up</p>
              <p className="text-sm text-slate-200 font-medium">
                {application.followUpDate ? format(new Date(application.followUpDate), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
            <div className="bg-background-dark p-4 rounded-lg border border-border-dark">
              <p className="text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wider flex items-center gap-1"><Clock className="w-3.5 h-3.5"/> Deadline</p>
              <p className="text-sm text-slate-200 font-medium">
                {application.deadline ? format(new Date(application.deadline), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div>
            <h3 className="text-sm font-semibold text-white border-b border-border-dark pb-2 mb-4">Job Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {application.location && (
                <div className="flex gap-3 text-slate-300">
                  <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs">Location</p>
                    <p>{application.location}</p>
                  </div>
                </div>
              )}
              {application.jobType && (
                <div className="flex gap-3 text-slate-300">
                  <Briefcase className="w-5 h-5 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs">Job Type</p>
                    <p>{application.jobType}</p>
                  </div>
                </div>
              )}
              {application.salaryRange && (
                <div className="flex gap-3 text-slate-300">
                  <IndianRupee className="w-5 h-5 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs">Salary Range</p>
                    <p>{application.salaryRange}</p>
                  </div>
                </div>
              )}
              {application.source && (
                <div className="flex gap-3 text-slate-300">
                  <Globe className="w-5 h-5 text-slate-500 shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs">Source</p>
                    <p>{application.source}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Long Text Areas */}
          {(application.jobDescription || application.notes) && (
            <div className="space-y-6">
              {application.jobDescription && (
                <div>
                  <h3 className="text-sm font-semibold text-white border-b border-border-dark pb-2 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary-500" /> Job Description
                  </h3>
                  <div className="bg-background-dark/50 rounded-lg p-4 border border-border-dark text-sm text-slate-300 whitespace-pre-wrap max-h-60 overflow-y-auto">
                    {application.jobDescription}
                  </div>
                </div>
              )}
              
              {application.notes && (
                <div>
                  <h3 className="text-sm font-semibold text-white border-b border-border-dark pb-2 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-500" /> Personal Notes
                  </h3>
                  <div className="bg-emerald-500/5 rounded-lg p-4 border border-emerald-500/20 text-sm text-slate-300 whitespace-pre-wrap">
                    {application.notes}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;
