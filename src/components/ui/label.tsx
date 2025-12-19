import React from "react";

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      {...props}
      className={
        "text-xs font-medium text-white/70 mb-1 block " +
        (className ?? "")
      }
    />
  );
}
