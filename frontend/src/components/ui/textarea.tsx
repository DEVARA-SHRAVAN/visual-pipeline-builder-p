import * as React from "react";
import { cn } from "../../lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      {...props}
      className={cn(
        `
        flex min-h-[60px] w-full rounded-md px-3 py-2 text-sm
        border transition-colors shadow-sm resize-none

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

Textarea.displayName = "Textarea";

export { Textarea };
