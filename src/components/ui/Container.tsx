import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  size = "lg",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg" | "xl";
}) {
  const sizes = {
    md: "max-w-3xl",
    lg: "max-w-7xl",
    xl: "max-w-[1360px]",
  };
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-12",
        sizes[size],
        className
      )}
    >
      {children}
    </div>
  );
}