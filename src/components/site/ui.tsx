// The few pieces every page shares, so a button or a link looks and behaves
// the same wherever it appears.

/**
 * The main action: filled pill. On hover it lifts, its shadow deepens and its
 * arrow rides out the right side while a second one arrives from the left.
 */
export const btnPrimary =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-7 text-base font-medium whitespace-nowrap text-ink shadow-[0_10px_34px_rgba(0,0,0,0.45)] transition-[background-color,translate,box-shadow,scale] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_18px_44px_rgba(0,0,0,0.6)] active:translate-y-0 active:scale-[0.98]";

/** The quiet action in the header: outlined pill that fills on hover. */
export const btnOutline =
  "inline-flex h-9 items-center justify-center rounded-full border border-paper/35 px-4 text-[13px] font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-300 ease-out-expo hover:border-paper hover:bg-paper hover:text-ink active:scale-[0.97]";

/** A link that leads on to another page; pair with <Arrow />. Its underline draws in on hover. */
export const textLink =
  "group relative inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-paper/80 transition-colors duration-200 hover:text-paper after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-expo hover:after:scale-x-100";

/** A link inside a sentence. */
export const inlineLink =
  "underline decoration-paper/30 underline-offset-4 transition-colors duration-200 hover:text-paper hover:decoration-paper";

const arrowIcon = (className: string) => (
  <svg
    viewBox="0 0 14 14"
    className={`h-3.5 w-3.5 fill-none stroke-current transition-transform duration-300 ease-out-expo ${className}`}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 7h10M8 3l4 4-4 4" />
  </svg>
);

// Two arrows in a window one arrow wide: on hover (of the nearest `group`) the
// first leaves to the right as the second comes in from the left.
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative block h-3.5 w-3.5 flex-none overflow-hidden ${className}`}>
      {arrowIcon("group-hover:translate-x-[130%]")}
      {arrowIcon("absolute inset-0 -translate-x-[130%] group-hover:translate-x-0")}
    </span>
  );
}

export function Close({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 14 14"
      className={`h-3.5 w-3.5 fill-none stroke-current ${className}`}
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M2 2l10 10M12 2 2 12" />
    </svg>
  );
}
