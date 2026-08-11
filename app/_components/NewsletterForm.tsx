"use client";

export function NewsletterForm() {
  return (
    <form
      className="flex gap-2 mb-6"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="your@email.com"
        className="flex-1 min-w-0 px-3 py-2.5 rounded-lg bg-card border border-border text-sm text-text placeholder:text-text-mute focus:outline-none focus:border-orange transition-colors"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-orange text-white font-semibold text-sm hover:bg-orange-soft transition glow-orange shrink-0"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </form>
  );
}
