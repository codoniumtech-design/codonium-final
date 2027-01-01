"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type ToastState = { message: string; variant: "success" | "error" } | null;

export function useToast() {
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(message: string, variant: "success" | "error" = "success") {
    setToast({ message, variant });
  }

  return { toast, showToast, clearToast: () => setToast(null) };
}

export default function Toast({
  toast,
  onClose,
}: {
  toast: ToastState;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const isSuccess = toast.variant === "success";

  // Portal to <body> so this fixed-position toast is never caught inside an
  // ancestor with a CSS transform (e.g. the Reveal scroll-in animation),
  // which would otherwise turn "fixed" into "relative to that ancestor".
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end"
    >
      <div
        className={`flex max-w-sm items-start gap-3 rounded-lg border px-4 py-3 shadow-lg animate-[toast-in_0.25s_ease-out] ${
          isSuccess
            ? "border-navy/10 bg-navy text-white"
            : "border-red-200 bg-white text-red-700"
        }`}
      >
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            isSuccess ? "bg-gold text-ink" : "bg-red-100 text-red-700"
          }`}
        >
          {isSuccess ? "✓" : "!"}
        </span>
        <p className="text-sm leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className={`ml-1 shrink-0 text-lg leading-none ${
            isSuccess ? "text-white/60 hover:text-white" : "text-red-400 hover:text-red-600"
          }`}
        >
          ×
        </button>
      </div>
    </div>,
    document.body
  );
}
