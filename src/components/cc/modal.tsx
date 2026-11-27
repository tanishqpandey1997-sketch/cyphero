import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Accessible modal: focus trap, Esc to close, labelled title.
 * Renders as a bottom sheet on phones (thumb zone) and a centred dialog on desktop.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-void/70 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          className={cn(
            "fixed z-[90] bg-raised border border-line text-fg shadow-2xl focus:outline-none",
            "inset-x-0 bottom-0 max-h-[90dvh] overflow-y-auto rounded-t-[var(--radius-xl)] p-6 pb-[calc(24px+var(--safe-bottom))]",
            "md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[min(520px,calc(100vw-32px))] md:rounded-card md:pb-6",
            className,
          )}
        >
          <div className="md:hidden mx-auto -mt-2 mb-4 h-1 w-10 rounded-pill bg-line-strong" aria-hidden />
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <Dialog.Title className="text-subheading font-medium">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="text-caption text-fg-2 mt-1">{description}</Dialog.Description>
              ) : (
                <Dialog.Description className="sr-only">{title}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Close"
              className="-mr-2 -mt-2 w-tap h-tap grid place-items-center rounded-button text-fg-2 hover:text-fg hover:bg-raised-2"
            >
              <X size={20} />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
