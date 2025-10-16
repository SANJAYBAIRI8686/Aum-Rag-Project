import React from 'react';

const buttonVariants = (variant, size) => {
  const baseClasses = "relative group border text-foreground mx-auto text-center rounded-full transition-all duration-200";
  
  const variantClasses = {
    default: "bg-orange-500/5 hover:bg-orange-500/0 border-orange-500/20",
    solid: "bg-orange-500 hover:bg-orange-600 text-white border-transparent hover:border-orange-400/50",
    ghost: "border-transparent bg-transparent hover:border-orange-500/50 hover:bg-orange-500/10",
  };
  
  const sizeClasses = {
    default: "px-7 py-1.5",
    sm: "px-4 py-0.5",
    lg: "px-10 py-2.5",
  };
  
  return `${baseClasses} ${variantClasses[variant] || variantClasses.default} ${sizeClasses[size] || sizeClasses.default}`;
};

const Button = React.forwardRef(({ 
  className = "", 
  neon = true, 
  size = "default", 
  variant = "default", 
  children, 
  ...props 
}, ref) => {
  return (
    <button
      className={`${buttonVariants(variant, size)} ${className}`}
      ref={ref}
      {...props}
    >
      <span className={`absolute h-px opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out inset-x-0 inset-y-0 bg-gradient-to-r w-3/4 mx-auto from-transparent via-orange-500 to-transparent ${neon ? 'block' : 'hidden'}`} />
      {children}
      <span className={`absolute group-hover:opacity-30 transition-all duration-500 ease-in-out inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-orange-500 to-transparent ${neon ? 'block' : 'hidden'}`} />
    </button>
  );
});

Button.displayName = 'Button';

export { Button, buttonVariants };

export default Button;

