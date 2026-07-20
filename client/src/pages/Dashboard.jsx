import React, { useState } from 'react';
import { UploadZone } from '../components/UploadZone.jsx';
import { JobDescriptionInput } from '../components/JobDescriptionInput.jsx';
import { MatchPreview } from '../components/MatchPreview.jsx';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import api from '../api/index.js';

export default function Dashboard() {
  const [matchData, setMatchData] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [resumeId, setResumeId] = useState(null);
  const [error, setError] = useState('');

  // Handle uploading parsed file state to server
  const handleFileSelected = async (file) => {
    setError('');
    const formData = new FormData();
    formData.append('resume', file);
    try {
      const response = await api.post('/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResumeId(response.data.resumeId);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload and parse resume file.');
    }
  };

  const handleMatch = async (jobText) => {
    if (!resumeId) {
      setError('Please select and upload your resume first.');
      return;
    }
    setError('');
    setAnalyzing(true);
    try {
      const response = await api.post('/resume/match', {
        resumeId,
        jobDescription: jobText,
      });
      
      // Transform MatchResult database entity to skill graph format
      const matched = response.data.matchedSkills.map(s => ({ skill: s, match: 100 }));
      const missing = response.data.missingSkills.map(s => ({ skill: s, match: 0 }));
      setMatchData([...matched, ...missing]);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze matching score.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-850 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold font-heading text-white tracking-tight">AI Matching Studio</h1>
          <p className="text-sm text-neutral-400">Upload your credentials and align them against standard industry descriptions.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Input Panel */}
        <div className="lg:col-span-3 space-y-6">
          <UploadZone onFileSelected={handleFileSelected} />
          <JobDescriptionInput onSubmit={handleMatch} />
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-xl flex flex-col min-h-[400px]">
          {analyzing ? (
            <div className="flex-1 flex flex-col justify-center items-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-neutral-400 animate-pulse">Running semantic skill gap evaluation...</p>
            </div>
          ) : matchData ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col"
            >
              <MatchPreview data={matchData} />
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col justify-center items-center text-center p-6 text-neutral-500 space-y-2">
              <Sparkles className="w-8 h-8 text-neutral-600 mb-2" />
              <p className="font-semibold text-neutral-400">No Match Computed Yet</p>
              <p className="text-sm max-w-xs">Upload your resume and submit a job description on the left to see matching confidence details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
