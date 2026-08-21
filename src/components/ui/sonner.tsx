import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "bg-paper text-ink border-line shadow-[var(--shadow-border)]",
        },
      }}
    />
  );
}
