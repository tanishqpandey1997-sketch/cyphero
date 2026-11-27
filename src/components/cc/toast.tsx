import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Toasts give feedback for every action (Nielsen #1) and carry an Undo
   where the action is reversible (Nielsen #3: user control and freedom). */

interface ToastItem {
  id: number;
  message: string;
  action?: { label: string; onClick: () => void };
}

const ToastCtx = React.createContext<(t: Omit<ToastItem, "id">) => void>(() => {});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const push = React.useCallback((t: Omit<ToastItem, "id">) => {
    const id = Date.now() + Math.random();
    setItems((xs) => [...xs.slice(-2), { ...t, id }]);
    window.setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 5000);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="fixed z-[100] left-1/2 -translate-x-1/2 w-[min(440px,calc(100vw-32px))] bottom-[calc(var(--tabbar-h)+var(--safe-bottom)+80px)] lg:bottom-24 flex flex-col gap-2 pointer-events-none"
      >
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto flex items-center justify-between gap-4 rounded-lg bg-whiteout text-ink px-4 py-3 shadow-xl"
            >
              <span className="text-body">{t.message}</span>
              {t.action && (
                <button
                  className="shrink-0 h-9 px-3 rounded-button text-body font-medium text-live-deep hover:bg-haze"
                  onClick={() => {
                    t.action!.onClick();
                    setItems((xs) => xs.filter((x) => x.id !== t.id));
                  }}
                >
                  {t.action.label}
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => React.useContext(ToastCtx);
