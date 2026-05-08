import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-xl border border-rule bg-surface px-3.5 py-2 text-sm text-ink transition-colors outline-none placeholder:text-ink-muted/80 focus-visible:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent/15 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-paper-deep disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15",
        className
      )}
      {...props}
    />
  )
}

export { Input }
