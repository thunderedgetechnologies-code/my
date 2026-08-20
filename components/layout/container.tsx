import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  copy,
  invert = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  invert?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center")}>
      <p className={cn("eyebrow", invert ? "text-cyan-300" : "text-blue-600")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "display mt-3 text-3xl font-semibold sm:text-4xl",
          invert ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-7",
            invert ? "text-white/70" : "text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
