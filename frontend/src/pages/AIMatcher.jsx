import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  BrainCircuit, Sparkles, AlertTriangle, Lightbulb,
  CheckCircle, FileText, Briefcase, Loader2, Target
} from 'lucide-react';
import { toast } from 'react-toastify';
import clsx from 'clsx';

const AIMatcher = () => {
  const [applications, setApplications] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [selectedResume, setSelectedResume] = useState('');

  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appsRes, resumesRes] = await Promise.all([
        api.get('/applications'),
        api.get('/resumes')
      ]);

      setApplications(appsRes.data.filter(app => app.jobDescription)); // Only apps with JD
      setResumes(resumesRes.data);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async () => {
    if (!selectedApp || !selectedResume) {
      return toast.error('Please select both an application and a resume');
    }

    setAnalyzing(true);
    setResult(null);

    try {
      const { data } = await api.post('/ai/match-score', {
        applicationId: selectedApp,
        resumeId: selectedResume
      });
      setResult(data);
      toast.success('Analysis complete!');
    } catch (error) {
      toast.error('Failed to generate match score. Make sure OpenAI API key is valid.');
    } finally {
      setAnalyzing(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-red-500';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 mb-6 shadow-lg shadow-primary-500/20">
          <BrainCircuit className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">AI Job Matcher</h1>
        <p className="text-slate-400">
          Compare your resume against a specific job description to get a match score, identify missing skills, and receive actionable suggestions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
          <label className="block text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary-400" />
            Select Job Application
          </label>
          <select
            value={selectedApp}
            onChange={(e) => setSelectedApp(e.target.value)}
            className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors appearance-none"
          >
            <option value="">-- Choose an application --</option>
            {applications.map(app => (
              <option key={app._id} value={app._id}>
                {app.jobTitle} at {app.companyName}
              </option>
            ))}
          </select>
          {applications.length === 0 && (
            <p className="text-xs text-amber-500 mt-2">
              No applications with a job description found. Please add one first.
            </p>
          )}
        </div>

        <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
          <label className="block text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-400" />
            Select Resume
          </label>
          <select
            value={selectedResume}
            onChange={(e) => setSelectedResume(e.target.value)}
            className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-primary-500 transition-colors appearance-none"
          >
            <option value="">-- Choose a resume --</option>
            {resumes.map(res => (
              <option key={res._id} value={res._id}>
                {res.resumeName}
              </option>
            ))}
          </select>
          {resumes.length === 0 && (
            <p className="text-xs text-amber-500 mt-2">
              No resumes uploaded yet. Please upload one in the Resume Manager.
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-center mb-10">
        <button
          onClick={handleMatch}
          disabled={!selectedApp || !selectedResume || analyzing}
          className="bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-500 hover:to-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-primary-500/25 flex items-center gap-3 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {analyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Match...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Match Score
            </>
          )}
        </button>
      </div>

      {result && (
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-8 relative overflow-hidden animate-in slide-in-from-bottom-8 duration-700">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="flex flex-col md:flex-row gap-10 items-center border-b border-border-dark pb-8 mb-8 relative z-10">
            <div className="flex flex-col items-center justify-center">
              <div className="relative">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-background-dark"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * result.matchScore) / 100}
                    className={clsx("transition-all duration-1000 ease-out", getScoreColor(result.matchScore))}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={clsx("text-4xl font-black", getScoreColor(result.matchScore))}>
                    {result.matchScore}%
                  </span>
                  <span className="text-xs text-slate-400 font-medium tracking-widest uppercase mt-1">Match</span>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete</h2>
              <p className="text-slate-400 mb-6">
                Based on the AI analysis, your resume is a <strong className="text-white">{result.matchScore >= 80 ? 'strong' : result.matchScore >= 60 ? 'moderate' : 'weak'} match</strong> for this role.
              </p>

              <div className="flex flex-wrap gap-2">
                {result.recommendedKeywords?.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full text-xs font-medium flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-background-dark rounded-xl p-5 border border-border-dark">
              <h3 className="font-semibold text-emerald-400 flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5" /> Strengths
              </h3>
              <ul className="space-y-3">
                {result.strengths?.map((str, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">•</span>
                    {str}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-background-dark rounded-xl p-5 border border-border-dark">
              <h3 className="font-semibold text-amber-400 flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5" /> Missing Skills
              </h3>
              <ul className="space-y-3">
                {result.missingSkills?.map((skill, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5">•</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-background-dark rounded-xl p-5 border border-border-dark">
              <h3 className="font-semibold text-purple-400 flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5" /> Suggestions
              </h3>
              <ul className="space-y-3">
                {result.suggestions?.map((sug, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span>
                    {sug}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIMatcher;
