import * as React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ children, ...props }: CardProps) {
  return (
    <div
      {...props}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        background: "#fff",
        ...(props.style || {}),
      }}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, ...props }: CardProps) {
  return (
    <div {...props} style={{ marginBottom: 12, ...(props.style || {}) }}>
      {children}
    </div>
  );
}

export function CardTitle({ children, ...props }: CardProps) {
  return (
    <h3 {...props} style={{ margin: 0, fontSize: 18, ...(props.style || {}) }}>
      {children}
    </h3>
  );
}

export function CardContent({ children, ...props }: CardProps) {
  return <div {...props}>{children}</div>;
}
