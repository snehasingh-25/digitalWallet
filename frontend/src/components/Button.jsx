const variants = {
  primary:
    "bg-background text-primary hover:bg-onahau-400 focus:ring-2 focus:ring-background/50",
  secondary:
    "bg-onahau-900 text-white hover:bg-onahau-700 focus:ring-2 focus:ring-onahau-900/50",
  danger:
    "bg-red-500 text-white hover:bg-red-600 focus:ring-2 focus:ring-red-300",
};

const sizes = {
  sm: "px-3 py-2 text-sm font-semibold",
  md: "px-5 py-3 text-base font-semibold",
  lg: "px-7 py-4 text-lg font-semibold",
  icon: "h-10 w-10 flex items-center justify-center text-lg font-semibold",
};

const Button = ({
  disabled,
  children,
  onClick,
  variant = "primary",
  size = "md",
}) => {
  const rounded = size === "icon" ? "rounded-full" : "rounded-lg";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center ${rounded}
        transition-colors duration-200 focus:outline-none
        ${variants[variant]} ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
