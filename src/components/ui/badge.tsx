import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-blue-200 bg-blue-50 text-[#0171fe] font-bold shadow-xs',
        secondary:
          'border-slate-200 bg-slate-100 text-[#03103b] font-bold',
        purple:
          'border-indigo-200 bg-indigo-50 text-indigo-900 font-bold',
        blue:
          'border-blue-200 bg-blue-50 text-[#0171fe] font-bold',
        emerald:
          'border-emerald-200 bg-emerald-50 text-emerald-900 font-bold',
        moss:
          'border-emerald-200 bg-emerald-50 text-emerald-900 font-bold',
        sand:
          'border-amber-200 bg-amber-50 text-amber-900 font-bold',
        outline:
          'border-slate-300 text-[#03103b] bg-white font-bold',
        destructive:
          'border-red-200 bg-red-50 text-red-800 font-bold',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
