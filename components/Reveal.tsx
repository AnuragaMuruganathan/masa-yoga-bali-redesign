export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}) {
  return (
    <div className={`reveal reveal-${direction} ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
