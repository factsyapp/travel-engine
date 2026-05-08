"use client";

export default function HeroSection() {
  return (
    <div className="text-center space-y-4 mb-2">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-medium">
        <span>✨</span>
        <span>Powered by Gemini AI</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
        Plan a trip that adapts<br className="hidden md:block" /> to reality.
      </h1>
      <p className="text-lg text-slate-500 max-w-lg mx-auto leading-relaxed">
        Tell us what you want. We&apos;ll build a real itinerary, then re-plan it the moment things change.
      </p>
    </div>
  );
}
