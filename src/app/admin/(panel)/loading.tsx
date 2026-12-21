/** Shown instantly while a portal page loads: a shimmering outline of the page. */
export default function PanelLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="ad-skel h-8 w-64 rounded-xl" />
      <div className="ad-skel mt-3 h-4 w-96 max-w-full rounded-lg" />
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="ad-skel h-32 rounded-3xl" />
        ))}
      </div>
      <div className="ad-skel mt-6 h-80 rounded-3xl" />
    </div>
  );
}
