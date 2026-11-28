/**
 * Splits a string into masked words for a rise-in reveal
 * (adapted from the React Bits SplitText pattern to Wrick's type and timing).
 * Animate the `[data-word]` spans with GSAP from the parent.
 */
export default function SplitWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="inline-block overflow-hidden pb-[0.08em] align-top"
          >
            <span data-word className="inline-block will-change-transform">
              {w}
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </span>
  );
}
