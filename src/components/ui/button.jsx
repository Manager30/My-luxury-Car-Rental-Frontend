import * as React from "react";

const Button = React.forwardRef(({ className, variant = "primary", size = "md", ...props }, ref) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

  const variantClasses = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-primary hover:bg-primary/10",
    hero: "bg-gradient-to-r from-primary to-primary-dark text-white hover:from-primary-dark hover:to-primary-darker shadow-lg"
  };

  const sizeClasses = {
    sm: "h-8 px-3 py-1 text-xs",
    md: "h-10 px-4 py-2",
    lg: "h-12 px-6 py-3 text-base"
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className || ""}`.trim();

  return (
    <button
      className={classes}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };
