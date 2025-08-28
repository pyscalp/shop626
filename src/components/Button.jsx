import { motion } from 'framer-motion';

/**
 * @typedef {'primary' | 'secondary' | 'outline'} ButtonVariant
 * @typedef {'sm' | 'md' | 'lg'} ButtonSize
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {ButtonVariant} [props.variant='primary'] - The visual style of the button.
 * @param {ButtonSize} [props.size='md'] - The size of the button.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {function} [props.onClick] - Click handler for the button.
 * @param {string} [props.type='button'] - The type attribute for the button.
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClasses = 'font-medium rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-accent text-text-light hover:bg-opacity-90 focus:ring-accent',
    secondary: 'bg-secondary text-text-light hover:bg-opacity-90 focus:ring-secondary',
    outline: 'border border-accent text-accent hover:bg-accent hover:text-text-light focus:ring-accent',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;