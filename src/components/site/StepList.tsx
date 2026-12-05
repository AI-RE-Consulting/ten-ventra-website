import type { Step } from "@/data/content";

export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-6">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
          <span aria-hidden className="pt-0.5 text-xs font-medium text-accent tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-paper">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-paper/70">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
