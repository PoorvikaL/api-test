import React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;
type H3Props = React.HTMLAttributes<HTMLHeadingElement>;

export function Card(props: DivProps) {
  return (
    <div
      {...props}
      className={
        "rounded-xl border border-white/10 bg-white/5 " +
        (props.className ?? "")
      }
    />
  );
}

export function CardHeader(props: DivProps) {
  return (
    <div
      {...props}
      className={
        "mb-2 border-b border-white/10 pb-2 " +
        (props.className ?? "")
      }
    />
  );
}

export function CardTitle(props: H3Props) {
  return (
    <h3
      {...props}
      className={
        "text-sm font-semibold text-white " +
        (props.className ?? "")
      }
    />
  );
}

export function CardContent(props: DivProps) {
  return (
    <div
      {...props}
      className={
        "text-sm text-white/80 " +
        (props.className ?? "")
      }
    />
  );
}
