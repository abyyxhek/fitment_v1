import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileCheck, Sparkles, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const steps = [
    {
      title: "Upload Resume",
      desc: "Drag & drop your resume in PDF/DOCX format. Our system securely parses your skills.",
      icon: <FileCheck className="w-8 h-8 text-primary" />,
    },
    {
      title: "Paste Job Post",
      desc: "Paste target job description to match qualifications and key requirements.",
      icon: <Sparkles className="w-8 h-8 text-primary" />,
    },
    {
      title: "Get AI Match Score",
      desc: "Receive real-time match scores, missing keyword insights, and bullet recommendations.",
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
    },
  ];

  const features = [
    {
      title: "ATS Optimization Check",
      desc: "Instantly scan your resume formatting, headers, and keyword density against top ATS filters.",
    },
    {
      title: "Skill Gap Analysis",
      desc: "Pinpoint missing technical and power skills required by employers.",
    },
    {
      title: "AI Bullet Redrafting",
      desc: "Generate professional bullet points tailored specifically to match this description.",
    },
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 flex flex-col md:flex-row items-center gap-12 text-left">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary font-medium">
            <Sparkles className="w-4 h-4 animate-pulse" /> Powered by Advanced LLMs
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-heading leading-tight">
            Optimize your resume for any <span className="text-gradient">job posting</span>.
          </h1>
          <p className="text-lg text-neutral-400 max-w-xl">
            Match keywords, analyze ATS compatibility, and rewrite descriptions with AI to pass screening and get interviewed.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-[1.02]"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center border border-neutral-700 bg-neutral-800/50 hover:bg-neutral-800 text-white font-medium px-6 py-3 rounded-lg transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Visual Mockup Area */}
        <div className="flex-1 relative w-full max-w-lg aspect-square bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <span className="text-sm font-semibold tracking-wider uppercase text-neutral-400">Analysis Preview</span>
            <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded-md text-xs font-semibold">Ready</span>
          </div>
          
          <div className="my-auto space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xl font-bold font-heading">Match Confidence</p>
                <p className="text-sm text-neutral-500">Software Engineer Role</p>
              </div>
              <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-primary/10 border-4 border-primary border-t-transparent animate-spin-slow">
                <span className="text-xl font-bold absolute text-white">87%</span>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase text-neutral-400">Missing Key Skills</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 bg-red-500/10 text-red-500 text-xs rounded-md font-semibold border border-red-500/20">TypeScript</span>
                <span className="px-2.5 py-1 bg-red-500/10 text-red-500 text-xs rounded-md font-semibold border border-red-500/20">Kubernetes</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-neutral-800 flex justify-between text-xs text-neutral-500">
            <span>ATS Compliance: High</span>
            <span>2.4s Process Time</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">How it Works</h2>
          <p className="text-neutral-400 max-w-xl mx-auto">Three simple steps to tailor your application to any recruiter's expectations.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl space-y-4 hover:border-neutral-700 transition-colors"
            >
              <div className="p-3 bg-neutral-800 rounded-lg w-max">{step.icon}</div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">Core Capabilities</h2>
          <p className="text-neutral-400 max-w-xl mx-auto">Advanced resume assessment utilities powered by deep analysis.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="p-6 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
              <h3 className="text-lg font-semibold text-white">{feat.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="p-12 bg-primary/5 border border-primary/10 rounded-2xl text-center space-y-6">
        <h2 className="text-5xl font-extrabold text-white font-heading">15,000+</h2>
        <p className="text-neutral-400 uppercase tracking-widest text-sm font-semibold">Resumes Matched & Tailored successfully</p>
      </section>

      {/* Footer */}
      <footer className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between text-sm text-neutral-500 gap-4">
        <span>© {new Date().getFullYear()} Resume Matcher. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </footer>
    </div>
  );
}
