import type { Faq } from "@/data/content";

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {faqs.map((f) => (
        <div key={f.id} id={f.id} className="scroll-mt-24 py-6 md:grid md:grid-cols-[1fr_1.6fr] md:gap-10">
          <dt className="text-[15px] font-semibold text-paper">{f.q}</dt>
          <dd className="mt-2 text-[15px] leading-relaxed text-paper/70 md:mt-0">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
