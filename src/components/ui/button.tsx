import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default:
          'bg-accent-blue text-white shadow-lg shadow-accent-blue/30 hover:brightness-95 hover:shadow-accent-blue/50',
        shimmer:
          'shimmer-btn text-white font-bold',
        gradient:
          'btn-gradient text-white font-bold',
        secondary:
          'bg-slate-100 text-[#03103b] border border-slate-200 hover:bg-slate-200 font-bold',
        outline:
          'border border-slate-300 bg-white text-[#03103b] hover:bg-slate-50 font-bold shadow-xs',
        glass:
          'bg-white text-[#03103b] hover:bg-slate-50 border border-slate-200 shadow-sm font-bold',
        ghost:
          'hover:bg-slate-100 text-[#03103b] font-semibold',
        link:
          'text-[#0171fe] font-bold underline-offset-4 hover:underline',
        destructive:
          'bg-red-600 text-white shadow-sm hover:bg-red-500',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-8 rounded-lg px-3 text-xs',
        lg: 'h-13 rounded-xl px-8 text-base font-bold',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
