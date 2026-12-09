import type { Step } from "@/data/content";

// Numbered steps joined by a rail; the last one, where the reader gets
// something, is the only one in colour.
export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-8">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s.title} className="relative grid grid-cols-[1.75rem_1fr] gap-x-4 md:gap-x-5">
            {!last && <span aria-hidden className="absolute top-9 -bottom-8 left-[13.5px] w-px bg-white/10" />}
            <span
              aria-hidden
              className={`grid h-7 w-7 place-items-center rounded-full border text-[11px] font-medium tabular-nums ${
                last ? "border-beacon/50 text-beacon" : "border-white/20 text-paper/70"
              }`}
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-serif text-[22px] leading-snug font-medium tracking-[-0.01em] text-paper">{s.title}</h3>
              <p className="mt-2 max-w-[58ch] text-lg leading-[1.6] text-paper/70">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
