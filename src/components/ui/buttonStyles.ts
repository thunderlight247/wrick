/**
 * Button class recipes. Two weights only: the filled lawn button for the
 * main action in a view, and the outlined button for everything else.
 */

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

export const buttonPrimary = `${base} bg-lawn text-paper hover:bg-lawn-deep`;

export const buttonOutline = `${base} border border-neutral-300/80 bg-transparent text-ink hover:border-ink hover:bg-ink/[0.03]`;

/** Outline variant for use on top of photography */
export const buttonOnImage = `${base} border border-paper/50 bg-paper/10 text-paper backdrop-blur-sm hover:bg-paper/20 hover:border-paper`;

export const buttonPrimaryOnImage = `${base} bg-paper text-ink hover:bg-white`;
