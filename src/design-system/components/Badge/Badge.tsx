import type { ComponentProps } from 'react';
import styles from './Badge.module.css';
import { Icon, type IconName } from '../Icon/Icon';

export type BadgeType = 'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeProps = Omit<ComponentProps<'span'>, 'className' | 'style'> & {
  className?: never;
  style?: never;
  type?: BadgeType;
  icon?: IconName;
  variant?: 'light' | 'dark';
  size?: 'small' | 'large';
  shape?: 'rounded' | 'circle';
};

/** Non-interactive label or count; give numeric badges context in the parent. */
export function Badge({ type = 'brand', variant = 'dark', size = 'small', shape = 'rounded', icon, children, ...props }: BadgeProps) {
  return <span {...props} className={[styles.badge, styles[type], styles[variant], styles[size], shape === 'circle' && styles.circle].filter(Boolean).join(' ')}>{icon && <Icon name={icon} size={size === 'small' ? 12 : 16} />}{children}</span>;
}
