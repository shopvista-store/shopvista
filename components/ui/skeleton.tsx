import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "shimmer animate-shimmer rounded-2xl bg-ink-100",
        className
      )}
      {...props}
    />
  );
}
