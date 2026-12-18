import { cn } from "@/lib/utils";

type CommonProps = {
  paddingX?: string;
  variant?: "light" | "dark";
};

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variantStyles = {
  light: "bg-accent text-accent-foreground hover:bg-white",
  dark: "bg-background text-foreground hover:bg-accent-dark-hover",
};

export default function Button({
  paddingX = "0.5rem",
  variant = "light",
  className,
  style,
  children,
  href,
  ...props
}: ButtonProps | LinkProps) {
  const sharedClassName = cn(
    "inline-flex w-full items-center justify-center whitespace-nowrap rounded-[10px] py-4 text-[12px] font-semibold uppercase tracking-[0.125rem] cursor-pointer transition-colors duration-300 lg:w-auto",
    variantStyles[variant],
    className,
  );
  const sharedStyle = { paddingLeft: paddingX, paddingRight: paddingX, ...style };

  if (href) {
    return (
      <a
        href={href}
        className={sharedClassName}
        style={sharedStyle}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={sharedClassName}
      style={sharedStyle}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
