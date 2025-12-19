import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "ghost" | "solid";
  size?: "icon" | "default";
};

export function Button({
  variant = "solid",
  size = "default",
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none";
  const variants =
    variant === "ghost"
      ? "bg-transparent hover:bg-white/10 text-white"
      : "bg-sky-600 hover:bg-sky-500 text-white";
  const sizes =
    size === "icon"
      ? "h-9 w-9"
      : "h-9 px-3";

  return (
    <button
      {...props}
      className={`${base} ${variants} ${sizes} ${className ?? ""}`}
    />
  );
}
