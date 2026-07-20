import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, FileText } from 'lucide-react';

export function UploadZone({ onFileSelected }) {
  const [fileName, setFileName] = useState('');

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      if (typeof onFileSelected === 'function') {
        onFileSelected(file);
      }
    }
  };

  return (
    <div className="border-2 border-dashed border-neutral-850 hover:border-primary/45 rounded-xl p-8 bg-neutral-900/50 text-center transition-all duration-300 shadow-sm relative overflow-hidden group">
      <label htmlFor="resumeUpload" className="cursor-pointer flex flex-col items-center space-y-3">
        {fileName ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="text-sm font-semibold text-neutral-200">Selected Resume:</span>
            <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono text-neutral-400">
              <FileText className="w-3.5 h-3.5 text-neutral-500" /> {fileName}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl group-hover:scale-105 transition-transform">
              <UploadCloud className="w-8 h-8 text-neutral-400 group-hover:text-primary transition-colors" />
            </div>
            <span className="text-sm font-semibold text-neutral-200">Upload your Resume</span>
            <span className="text-xs text-neutral-500">Support PDF, DOCX up to 10MB</span>
          </div>
        )}
        <input
          id="resumeUpload"
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleChange}
        />
      </label>
    </div>
  );
}
