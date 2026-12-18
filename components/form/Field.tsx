import { cn } from "@/lib/utils";

export type FieldProps = {
  label: string;
  error?: string;
};

export const FIELD_CONTROL =
  "peer w-full rounded-2xl border border-accent-foreground/10 bg-accent-foreground/3 px-4 pt-[1.375rem] text-base font-medium leading-6 text-accent-foreground outline-none transition-colors duration-300 focus:border-accent-foreground/20 [&:not(:placeholder-shown)]:border-accent-foreground/20";

export const FIELD_LABEL =
  "pointer-events-none absolute left-4 top-[0.5625rem] text-xs font-medium leading-normal text-accent-foreground opacity-60 transition-all duration-200 peer-[:placeholder-shown:not(:focus)]:text-base peer-[:placeholder-shown:not(:focus)]:leading-6 peer-[:placeholder-shown:not(:focus)]:opacity-100";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="absolute left-0 top-full text-[0.625rem] font-medium uppercase leading-normal text-error"
    >
      {message}
    </p>
  );
}

export function Input({
  label,
  error,
  className,
  id,
  ...props
}: FieldProps & React.ComponentProps<"input">) {
  const fieldId = id ?? props.name;
  const errorId = `${fieldId}-error`;

  return (
    <div className={cn("relative w-full", className)}>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
        placeholder=" "
        className={cn(FIELD_CONTROL, "h-14 pb-2.5")}
      />
      <label
        htmlFor={fieldId}
        className={cn(
          FIELD_LABEL,
          "peer-[:placeholder-shown:not(:focus)]:top-1/2 peer-[:placeholder-shown:not(:focus)]:-translate-y-1/2",
        )}
      >
        {label}
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function Textarea({
  label,
  error,
  className,
  id,
  ...props
}: FieldProps & React.ComponentProps<"textarea">) {
  const fieldId = id ?? props.name;
  const errorId = `${fieldId}-error`;

  return (
    <div className={cn("relative w-full", className)}>
      <textarea
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
        placeholder=" "
        className={cn(
          FIELD_CONTROL,
          "block h-[7.125rem] resize-none pb-4 lg:h-[9.375rem]",
        )}
      />
      <label
        htmlFor={fieldId}
        className={cn(FIELD_LABEL, "peer-[:placeholder-shown:not(:focus)]:top-4")}
      >
        {label}
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
