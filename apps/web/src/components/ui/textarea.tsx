import * as React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ style, rows = 4, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      {...props}
      style={{
        width: "100%",
        padding: "8px 12px",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        outline: "none",
        ...(style || {}),
      }}
    />
  )
);

Textarea.displayName = "Textarea";
