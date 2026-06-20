import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const typographyVariants = cva(
  "text-primary dark:text-primary-fixed-dim",
  {
    variants: {
      variant: {
        "display-lg": "font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-balance",
        "headline-lg": "font-headline-lg text-headline-lg",
        "headline-md": "font-headline-md text-headline-md",
        "body-lg": "font-body-lg text-body-lg text-secondary",
        "body-md": "font-body-md text-body-md text-secondary",
        "label-lg": "font-label-lg text-label-lg",
        "label-sm": "font-label-sm text-label-sm",
      },
    },
    defaultVariants: {
      variant: "body-md",
    },
  }
)

export interface TypographyProps
  extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement | HTMLSpanElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType
}

function Typography({ className, variant, as, ...props }: TypographyProps) {
  const Comp = as || (
    variant?.includes("display") ? "h1" :
    variant === "headline-lg" ? "h2" :
    variant === "headline-md" ? "h3" :
    variant?.includes("body") ? "p" : "span"
  )

  return (
    <Comp
      className={cn(typographyVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Typography, typographyVariants }
