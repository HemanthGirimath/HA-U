import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  dark?: boolean;
}

export function SectionLabel({ children, dark = false }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
      <span
        className={cn(
          "font-mono text-xs font-medium uppercase tracking-[0.06em]",
          dark ? "text-mute-2" : "text-mute"
        )}
      >
        {children}
      </span>
    </div>
  );
}
