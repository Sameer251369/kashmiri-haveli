/**
 * Marks content the restaurant has not supplied yet. Rendered as bracket text so
 * it can never be mistaken for a fact; the bracket sentence itself is the label.
 */
export default function Placeholder({ note, className = '' }) {
  return (
    <span
      className={`inline-block max-w-[16rem] rounded-control border border-dashed border-walnut/45 bg-cream-deep/50 px-2 py-1 font-sans text-[0.72rem] leading-snug break-words text-walnut/80 ${className}`}
      title={note}
    >
      [PLACEHOLDER: {note}]
    </span>
  );
}
