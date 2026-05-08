"use client";

export default function HeroSection() {
  return (
    <header className="space-y-4">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight">
        Where do you want to go?
      </h1>
      <p className="text-base text-ink-soft leading-relaxed max-w-[52ch]">
        Tell us your destination and preferences. We&apos;ll create a detailed, 
        personalized itinerary with real costs, travel times, and local tips.
      </p>
    </header>
  );
}
