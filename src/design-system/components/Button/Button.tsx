import type { ComponentProps } from 'react';
import styles from './Button.module.css';

export type ButtonProps = Omit<ComponentProps<'button'>, 'className' | 'style'> & {
  className?: never;
  style?: never;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'normal' | 'large';
  disabled?: boolean;
};

export function Button({
  variant = 'primary',
  size = 'normal',
  type = 'button',
  disabled = false,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={[styles.button, styles[variant], styles[size]].filter(Boolean).join(' ')}
    />
  );
}
