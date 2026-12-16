import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-[#0E7C66]/25 bg-[#102026] px-4 py-3 text-sm font-medium text-white shadow-lg"
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0E7C66] text-white">
        <Check className="h-3 w-3" aria-hidden="true" />
      </span>
      <span>{message}</span>
    </div>
  );
}
