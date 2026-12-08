import type { Faq } from "@/data/content";

// Questions as native disclosure rows: the answers are in the server HTML
// either way, and nothing needs a script. `openFirst` shows one answer so the
// list does not read as a wall of closed doors.
export default function FaqList({ faqs, openFirst = false }: { faqs: Faq[]; openFirst?: boolean }) {
  return (
    <div className="border-t border-white/10">
      {faqs.map((f, i) => (
        <details key={f.id} id={f.id} open={openFirst && i === 0} className="group scroll-mt-24 border-b border-white/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg leading-snug font-medium text-paper/90 transition-colors duration-200 hover:text-paper">
            <span>{f.q}</span>
            <span aria-hidden className="relative h-3 w-3 flex-none text-paper/60">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:rotate-90" />
            </span>
          </summary>
          <p className="max-w-[58ch] pr-8 pb-6 text-lg leading-[1.6] text-paper/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
