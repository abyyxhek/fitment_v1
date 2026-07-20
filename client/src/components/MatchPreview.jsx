import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';

export function MatchPreview({ data = null }) {
  const placeholder = [
    { skill: 'React', match: 95 },
    { skill: 'JavaScript', match: 88 },
    { skill: 'TailwindCSS', match: 80 },
    { skill: 'Node.js', match: 72 },
    { skill: 'TypeScript', match: 45 },
  ];

  const list = data || placeholder;
  
  // Calculate average overall match score (handle empty arrays gracefully)
  const avgScore = list.length > 0 
    ? Math.round(list.reduce((acc, curr) => acc + curr.match, 0) / list.length) 
    : 80;
  
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = avgScore / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= avgScore) {
        clearInterval(timer);
        setAnimatedScore(avgScore);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [avgScore]);

  return (
    <div className="space-y-8 flex flex-col h-full justify-between">
      {/* Match Score Display */}
      <div className="flex flex-col items-center text-center space-y-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Overall Match Score</span>
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="var(--border)"
              strokeWidth="6"
              fill="transparent"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              stroke="var(--primary)"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={263.89}
              initial={{ strokeDashoffset: 263.89 }}
              animate={{ strokeDashoffset: 263.89 - (263.89 * avgScore) / 100 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              strokeLinecap="round"
            />
          </svg>
          <div className="text-center">
            <span className="text-4xl font-extrabold font-heading text-white tracking-tightest font-mono">
              {animatedScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Skill Breakdown */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Match Breakdown</h3>
        <div className="space-y-2">
          {list.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-neutral-950 border border-border rounded-lg">
              <div className="flex items-center gap-2">
                {item.match >= 70 ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                )}
                <span className="text-sm font-semibold text-neutral-200">{item.skill}</span>
              </div>
              <span className="text-xs font-bold font-mono text-neutral-400">{item.match}% match</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-start gap-3">
        <div className="p-1.5 bg-primary/10 rounded-lg text-primary mt-0.5">
          <ArrowUpRight className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-neutral-200">AI Optimization Tip</p>
          <p className="text-xs text-neutral-400 leading-normal mt-0.5">
            Add TypeScript and interface details to your project descriptions to raise your match score above 90%.
          </p>
        </div>
      </div>
    </div>
  );
}
