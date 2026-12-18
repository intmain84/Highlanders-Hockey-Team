"use client";

import { useEffect, useRef, useState } from "react";
import { FieldError, type FieldProps } from "@/components/form/Field";
import {
  COUNTRY_DIAL_OPTIONS,
  DEFAULT_COUNTRY_DIAL_OPTION,
} from "@/lib/countryCodes";
import { cn } from "@/lib/utils";

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M8 10L12 14L16 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CountryCodeDropdown({
  dialCode,
  onChange,
  searchPlaceholder,
}: {
  dialCode: string;
  onChange: (dialCode: string) => void;
  searchPlaceholder: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const filteredOptions = COUNTRY_DIAL_OPTIONS.filter((option) =>
    option.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex cursor-pointer items-center gap-0.5 text-base font-medium leading-6 text-accent-foreground"
      >
        {dialCode}
        <ChevronIcon
          className={cn(
            "size-6 transition-transform duration-300",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        inert={!isOpen}
        className={cn(
          "absolute left-0 top-full z-10 mt-2 flex max-h-60 w-64 flex-col overflow-hidden rounded-2xl border border-accent-foreground/10 bg-accent transition-all duration-200",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0",
        )}
      >
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          className="border-b border-accent-foreground/10 bg-transparent px-3 py-2 text-sm text-accent-foreground outline-none placeholder:text-accent-foreground/50"
        />
        <div role="listbox" className="overflow-y-auto">
          {filteredOptions.map((option) => (
            <button
              key={option.code}
              type="button"
              role="option"
              aria-selected={option.dialCode === dialCode}
              onClick={() => {
                onChange(option.dialCode);
                setIsOpen(false);
                setQuery("");
              }}
              className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-sm text-accent-foreground transition-colors duration-200 hover:bg-accent-foreground/5"
            >
              <span>{option.name}</span>
              <span className="text-accent-foreground/60">
                {option.dialCode}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

type PhoneInputProps = FieldProps &
  React.ComponentProps<"input"> & {
    dialCode?: string;
    onDialCodeChange?: (dialCode: string) => void;
    searchPlaceholder?: string;
  };

export default function PhoneInput({
  label,
  error,
  className,
  id,
  dialCode,
  onDialCodeChange,
  searchPlaceholder = "Search country",
  onChange,
  ...props
}: PhoneInputProps) {
  const [ownDialCode, setOwnDialCode] = useState(
    DEFAULT_COUNTRY_DIAL_OPTION.dialCode,
  );
  const currentDialCode = dialCode ?? ownDialCode;
  const fieldId = id ?? props.name;
  const errorId = `${fieldId}-error`;

  function handleDialCodeChange(next: string) {
    setOwnDialCode(next);
    onDialCodeChange?.(next);
  }

  return (
    <div className={cn("relative w-full", className)}>
      <div className="flex h-14 w-full items-center rounded-2xl border border-accent-foreground/10 bg-accent-foreground/3 px-4 transition-colors duration-300 focus-within:border-accent-foreground/20">
        <div className="flex w-full flex-col justify-center">
          <label
            htmlFor={fieldId}
            className="text-xs font-medium leading-normal text-accent-foreground opacity-60"
          >
            {label}
          </label>
          <div className="flex items-center gap-2">
            <CountryCodeDropdown
              dialCode={currentDialCode}
              onChange={handleDialCodeChange}
              searchPlaceholder={searchPlaceholder}
            />
            <input
              id={fieldId}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              {...props}
              onChange={(event) => {
                event.target.value = event.target.value.replace(/\D/g, "");
                onChange?.(event);
              }}
              className="w-full bg-transparent text-base font-medium leading-6 text-accent-foreground outline-none"
            />
          </div>
        </div>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
