"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding font-label-lg text-label-lg whitespace-nowrap transition-all duration-300 outline-none select-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-surface-cream hover:bg-ether-indigo-light",
        outline:
          "border-secondary text-primary hover:bg-secondary-container/30",
        secondary:
          "bg-secondary text-surface-cream hover:bg-secondary/80",
        ghost:
          "hover:bg-healing-sage/10 hover:text-primary",
        destructive:
          "bg-error text-on-error hover:bg-error/80",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "px-8 py-3",
        sm: "px-6 py-2 text-label-sm",
        lg: "px-8 py-4",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    if (asChild && React.isValidElement(props.children)) {
      const child = props.children as React.ReactElement<any>
      return React.cloneElement(child, {
        className: cn(buttonVariants({ variant, size, className }), child.props.className),
        ...props,
        children: child.props.children,
        ref: (node: any) => {
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
          
          if (typeof (child as any).ref === 'function') (child as any).ref(node)
          else if ((child as any).ref) ((child as any).ref as any).current = node
        }
      })
    }

    return (
      <ButtonPrimitive
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
