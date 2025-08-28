import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const spinnerVariants = cva(
  "animate-spin rounded-full border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]",
  {
    variants: {
      size: {
        sm: "h-4 w-4 border-2",
        md: "h-6 w-6 border-2",
        lg: "h-8 w-8 border-[3px]",
        xl: "h-12 w-12 border-4",
      },
      variant: {
        default: "text-primary",
        secondary: "text-secondary",
        muted: "text-muted-foreground",
        white: "text-white",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  }
);

export interface LoadingSpinnerProps extends VariantProps<typeof spinnerVariants> {
  className?: string;
  label?: string;
}

export function LoadingSpinner({ size, variant, className, label }: LoadingSpinnerProps) {
  return (
    <div 
      className="inline-flex items-center justify-center"
      role="status"
      aria-label={label || "Loading"}
    >
      <div className={cn(spinnerVariants({ size, variant }), className)} />
      {label && (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}

// Alternative spinner designs
export interface PulseSpinnerProps extends VariantProps<typeof spinnerVariants> {
  className?: string;
  label?: string;
}

export function PulseSpinner({ size, variant, className, label }: PulseSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8",
    xl: "h-12 w-12",
  };

  const variantClasses = {
    default: "bg-primary",
    secondary: "bg-secondary",
    muted: "bg-muted-foreground",
    white: "bg-white",
  };

  return (
    <div 
      className="inline-flex items-center justify-center"
      role="status"
      aria-label={label || "Loading"}
    >
      <div 
        className={cn(
          "animate-pulse rounded-full",
          sizeClasses[size || 'md'],
          variantClasses[variant || 'default'],
          className
        )} 
      />
      {label && (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}

export interface DotsSpinnerProps extends VariantProps<typeof spinnerVariants> {
  className?: string;
  label?: string;
}

export function DotsSpinner({ size, variant, className, label }: DotsSpinnerProps) {
  const sizeClasses = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4", 
    xl: "h-6 w-6",
  };

  const variantClasses = {
    default: "bg-primary",
    secondary: "bg-secondary", 
    muted: "bg-muted-foreground",
    white: "bg-white",
  };

  return (
    <div 
      className="inline-flex items-center justify-center space-x-1"
      role="status"
      aria-label={label || "Loading"}
    >
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className={cn(
            "animate-bounce rounded-full",
            sizeClasses[size || 'md'],
            variantClasses[variant || 'default'],
            className
          )}
          style={{
            animationDelay: `${index * 0.1}s`,
            animationDuration: '0.6s',
          }}
        />
      ))}
      {label && (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}

// Full screen loading overlay
export interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  spinnerProps?: LoadingSpinnerProps;
}

export function LoadingOverlay({ 
  isVisible, 
  message = "Loading...", 
  spinnerProps 
}: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm dark:bg-black/80">
      <div className="flex flex-col items-center space-y-4">
        <LoadingSpinner size="lg" {...spinnerProps} />
        {message && (
          <p className="text-sm font-medium text-muted-foreground">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}