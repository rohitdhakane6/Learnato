import * as React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ style, ...props }, ref) => (
    <input
      ref={ref}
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

Input.displayName = "Input";
