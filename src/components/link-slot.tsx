import type { ReactNode } from "react";

type LinkSlotProps = {
  href: string | null;
  children: ReactNode;
  className?: string;
};

export function LinkSlot({ href, children, className = "" }: LinkSlotProps) {
  const classes = `link-slot ${className}`;

  return href ? (
    <a href={href} className={classes}>{children}</a>
  ) : (
    <span className={`${classes} link-pending`}>
      {children}
      <span className="sr-only"> (link pending)</span>
    </span>
  );
}
