import type { ReactNode } from "react";

// Wspólne elementy formularzy landing page'y BMW (CarPlay/kodowanie i zdalne
// odpalanie). Osobny plik, żeby formularz jednej strony nie ciągnął do
// przeglądarki danych drugiej.

export function isPhone(value: string) {
  const v = value.trim();
  return /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 9;
}

export const inputClasses =
  "w-full rounded border border-ink-700 bg-ink-950 px-3.5 py-3 text-base text-paper-100 placeholder:text-paper-500 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:py-2.5 sm:text-sm aria-[invalid=true]:border-red-400";

export function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-paper-200">
        {label}
        {optional && <span className="ml-1.5 font-normal text-paper-500">(opcjonalnie)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-paper-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
