/**
 * Section separator — registration marks instead of a full-bleed rule.
 * Two small crosses pinned to the content margins, like crop marks on a
 * printed sheet. Every paper section opens with this.
 */
function Cross() {
  return (
    <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-ink/30">
      <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function SectionMark() {
  return (
    <div aria-hidden="true" className="absolute top-9 inset-x-0 pointer-events-none">
      <div className="max-w-8xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Cross />
        <Cross />
      </div>
    </div>
  );
}
