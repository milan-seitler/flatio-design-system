import type { ComponentProps } from 'react';
import styles from './Divider.module.css';

export type DividerProps = Omit<ComponentProps<'hr'>, 'className' | 'style'> & { className?: never; style?: never; variant?: 'line' | 'section' };

export function Divider({ variant = 'line', ...props }: DividerProps) {
  return <hr {...props} className={[styles.divider, variant === 'section' && styles.section].filter(Boolean).join(' ')} />;
}
