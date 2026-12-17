/**
 * A stamped label in a panel corner, like a seal on a manuscript or a manga
 * caption box: «نبرد»، «سوگ»، «گذر». Text only; no sound, no motion.
 */
export function ActionLabel({ children, tone = "burgundy", className = "" }: { children: string; tone?: "burgundy" | "gold" | "fire"; className?: string }) {
  const t = {
    burgundy: "border-burgundy-hi text-burgundy-hi",
    gold: "border-gold text-gold",
    fire: "border-fire text-fire",
  }[tone];
  return (
    <span className={`inline-block -rotate-3 border-2 px-2.5 py-0.5 font-display text-lg leading-7 ${t} ${className}`}>
      {children}
    </span>
  );
}
