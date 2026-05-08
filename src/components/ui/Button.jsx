const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle =
    'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 px-6 py-3 rounded-sm';
  const variants = {
    primary: 'bg-white text-stone-900 hover:bg-stone-200',
    primaryDark: 'bg-stone-900 text-white hover:bg-stone-800',
    secondary: 'bg-stone-800 text-white hover:bg-stone-700 border border-stone-700',
    outline: 'border border-white text-white hover:bg-white hover:text-stone-900',
    outlineDark: 'border border-stone-300 text-stone-900 hover:bg-stone-50 hover:border-stone-900',
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
