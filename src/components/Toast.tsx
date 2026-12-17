import { Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed right-5 bottom-5 z-50 flex max-w-sm items-start gap-3 rounded-lg border border-zinc-800 bg-[#101014] px-4 py-3 text-xs text-zinc-200 shadow-xl"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
      <p className="leading-relaxed">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
