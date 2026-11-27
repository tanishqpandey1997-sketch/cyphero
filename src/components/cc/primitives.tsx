import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Link } from "react-router-dom";
import { AlertCircle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- Button ----------
 * One primary action per view (Von Restorff). All sizes meet the 44px
 * touch minimum except `sm`, which is only used inside dense desktop rows. */
export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 select-none",
  {
    variants: {
      variant: {
        primary: "bg-whiteout text-ink hover:bg-haze active:bg-[#e6e6e6]",
        secondary: "bg-raised text-fg border border-line hover:border-line-strong hover:bg-raised-2",
        ghost: "text-fg-2 hover:text-fg hover:bg-raised",
        accent: "bg-live text-void hover:brightness-110",
        danger: "bg-transparent text-[var(--color-error)] border border-[var(--color-error)] hover:bg-raised-2",
        inverse: "bg-ink text-whiteout hover:bg-black",
      },
      size: {
        sm: "h-9 px-3 text-caption",
        md: "h-tap px-4 text-body",
        lg: "h-[52px] px-6 text-body",
        icon: "h-tap w-tap",
      },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, block, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonStyles({ variant, size, block }), className)} {...props} />;
  },
);
Button.displayName = "Button";

/* ---------- Chip (filter toggle) ---------- */
export function Chip({
  selected,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "h-11 md:h-9 shrink-0 rounded-pill px-4 text-caption font-medium border transition-colors",
        selected
          ? "bg-whiteout text-ink border-whiteout"
          : "bg-transparent text-fg-2 border-line hover:text-fg hover:border-line-strong",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* Horizontal scrolling chip row with a label for screen readers */
export function ChipRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 px-4 md:mx-0 md:px-0 flex gap-2 overflow-x-auto no-scrollbar">
      {children}
    </div>
  );
}

/* ---------- Avatar ---------- */
export function Avatar({
  src,
  name,
  size = 40,
  ring,
  className,
}: {
  src: string;
  name: string;
  size?: number;
  ring?: boolean;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      className={cn(
        "shrink-0 rounded-pill object-cover bg-raised-2",
        ring && "ring-2 ring-live ring-offset-2 ring-offset-void",
        className,
      )}
      style={{ width: size, height: size }}
    />
  );
}

/* ---------- Status badges ---------- */
/* "Live" is a strip of red gaffer tape with a blinking lamp, the same
   everywhere it appears so it reads at a glance. Background classes
   passed in by older callers are ignored: the tape is always red. */
export function LiveBadge({ className, label = "Live" }: { className?: string; label?: string }) {
  const rest = (className ?? "").split(/\s+/).filter((c) => c && !c.startsWith("bg-")).join(" ");
  return (
    <span className={cn("tape tape-live", rest)}>
      <span className="live-dot !bg-void" aria-hidden />
      {label}
    </span>
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center h-6 px-2 rounded-md bg-raised-2 text-fg-2 text-caption", className)}>
      {children}
    </span>
  );
}

/* ---------- Card ---------- */
export function Card({
  className,
  interactive,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card bg-raised border border-line p-card",
        interactive && "transition-colors hover:border-line-strong",
        className,
      )}
      {...props}
    />
  );
}

/* ---------- Section header ---------- */
export function SectionHeader({
  title,
  description,
  to,
  linkLabel = "See all",
  id,
}: {
  title: string;
  description?: string;
  to?: string;
  linkLabel?: string;
  id?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        <h2 id={id} className="text-subheading font-medium text-fg">
          {title}
        </h2>
        {description && <p className="text-caption text-fg-2 mt-1">{description}</p>}
      </div>
      {to && (
        <Link
          to={to}
          className="shrink-0 inline-flex items-center gap-1 h-tap text-caption text-fg-2 hover:text-fg"
        >
          {linkLabel}
          <ChevronRight size={16} aria-hidden />
        </Link>
      )}
    </div>
  );
}

/* ---------- Page header ---------- */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pt-6 pb-6 md:pt-10">
      <div className="max-w-2xl">
        <h1 className="text-heading md:text-heading-lg display-compressed">{title}</h1>
        {description && <p className="text-body text-fg-2 mt-3">{description}</p>}
      </div>
      {actions && <div className="flex gap-2 shrink-0">{actions}</div>}
    </header>
  );
}

/* ---------- Empty state (Nielsen #9: help users recover) ---------- */
export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-dashed border-line-strong p-8 text-center">
      <p className="text-subheading font-medium">{title}</p>
      <p className="text-body text-fg-2 mt-2 max-w-md mx-auto">{body}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

/* ---------- Search field ---------- */
export const SearchField = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { label: string; onClear?: () => void }
>(({ label, className, onClear, value, ...props }, ref) => (
  <label className={cn("relative block", className)}>
    <span className="sr-only">{label}</span>
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="absolute left-3 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-fg-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
    <input
      ref={ref}
      type="search"
      value={value}
      className="w-full h-tap rounded-input bg-raised border border-line pl-10 pr-10 text-body text-fg placeholder:text-fg-3 focus:border-whiteout focus:outline-none"
      {...props}
    />
    {onClear && value ? (
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear search"
        className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 grid place-items-center text-fg-3 hover:text-fg"
      >
        ×
      </button>
    ) : null}
  </label>
));
SearchField.displayName = "SearchField";

/* ---------- Form field ---------- */
export function Field({
  label,
  hint,
  error,
  children,
  htmlFor,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-caption font-medium text-fg">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="flex items-start gap-1.5 text-caption text-[var(--color-error)]">
          <AlertCircle size={14} className="mt-[3px] shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p className="text-caption text-fg-3">{hint}</p>
      ) : null}
    </div>
  );
}

export const inputStyles =
  "w-full h-tap rounded-input bg-void border border-line px-3 text-body text-fg placeholder:text-fg-3 focus:border-whiteout focus:outline-none aria-[invalid=true]:border-[var(--color-error)]";

/* Multi-line fields: same look as inputs, height set by rows */
export const textareaStyles =
  "w-full min-h-[96px] rounded-input bg-void border border-line px-3 py-2 text-body text-fg placeholder:text-fg-3 resize-y focus:border-whiteout focus:outline-none aria-[invalid=true]:border-[var(--color-error)]";
