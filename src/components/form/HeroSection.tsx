"use client";

export default function HeroSection() {
  return (
    <header className="space-y-5">
      <span className="label-cap text-ink-muted">A new itinerary</span>
      <h1 className="font-display text-5xl md:text-[3.75rem] leading-[1.02] tracking-[-0.025em] text-ink">
        Tell us where, <span className="italic font-light text-accent">we&apos;ll write</span>
        <br className="hidden md:block" /> the days.
      </h1>
      <p className="text-base text-ink-soft leading-relaxed max-w-[42ch]">
        Wayfind drafts a real itinerary — clustered by neighborhood, paced
        to your taste, costed in rupees. Then re-plans the moment anything
        changes.
      </p>
    </header>
  );
}
