export function SectionDivider({
  variant = "cyan",
}: {
  variant?: "cyan" | "blue";
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-8" aria-hidden="true">
      <div
        className={`h-px w-full bg-gradient-to-r from-transparent ${
          variant === "cyan" ? "via-cyan-400/55" : "via-blue-500/55"
        } to-transparent`}
      />
    </div>
  );
}
