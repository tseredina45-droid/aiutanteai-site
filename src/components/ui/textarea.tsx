import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <textarea
          className={cn(
            'flex min-h-[90px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#03103b] placeholder:text-slate-400 focus-visible:outline-none focus-visible:border-[#0171fe] focus-visible:ring-2 focus-visible:ring-[#0171fe]/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-none shadow-xs',
            error && 'border-red-500 focus-visible:ring-red-500/20',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
