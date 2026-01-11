import * as React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      {...props}
      className={cn(
        `
        flex h-9 w-full rounded-md px-3 py-1 text-sm
        border transition-colors shadow-sm

        bg-white text-gray-900
        placeholder:text-gray-400
        border-gray-300

        dark:bg-neutral-800 dark:text-gray-100
        dark:placeholder:text-gray-500
        dark:border-neutral-600

        focus-visible:outline-none
        focus-visible:ring-1
        focus-visible:ring-indigo-500

        disabled:cursor-not-allowed
        disabled:opacity-50
        `,
        className
      )}
    />
  );
});

Input.displayName = "Input";

export { Input };
