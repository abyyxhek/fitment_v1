import React, { useState } from 'react';
import { Send } from 'lucide-react';

export function JobDescriptionInput({ onSubmit }) {
  const [description, setDescription] = useState('');

  const handleChange = (e) => setDescription(e.target.value);

  const handleSubmit = () => {
    if (description.trim() && typeof onSubmit === 'function') {
      onSubmit(description.trim());
    }
  };

  return (
    <div className="flex flex-col space-y-4 p-6 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl">
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-neutral-300 uppercase tracking-wider" htmlFor="jobDesc">
          Job Description
        </label>
        <span className="text-xs text-neutral-500 font-mono">{description.length} chars</span>
      </div>
      <textarea
        id="jobDesc"
        rows={6}
        className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
        placeholder="Paste the target job description or requirements summary..."
        value={description}
        onChange={handleChange}
      />
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!description.trim()}
        className="self-end flex items-center space-x-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" />
        <span>Match Resume</span>
      </button>
    </div>
  );
}
