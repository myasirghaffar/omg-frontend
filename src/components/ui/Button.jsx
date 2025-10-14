import { forwardRef } from "react";

const Button = forwardRef(
  (
    { className = "", variant = "primary", size = "md", children, ...props },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary: "bg-primary-500 text-black hover:bg-primary-600",
      secondary: "bg-gray-700 text-gray-200 hover:bg-gray-600",
      outline:
        "border border-gray-600 bg-transparent text-gray-300 hover:bg-gray-700 hover:text-gray-200",
      ghost: "text-gray-400 hover:bg-gray-800 hover:text-gray-200",
      danger: "bg-red-600 text-white hover:bg-red-700",
    };

    const sizes = {
      sm: "h-8 px-3.5 text-sm",
      md: "h-10 px-4 py-2",
      lg: "h-12 px-6 text-lg",
    };

    const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
