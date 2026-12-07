import { Icon } from '../Icon/Icon';
import type { ComponentProps, ReactNode } from 'react';
import styles from './Checkbox.module.css';

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'size' | 'className' | 'style'> & { className?: never; style?: never; label: ReactNode };

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className={styles.checkbox}>
      <span className={styles.control}>
        <input {...props} type="checkbox" className={styles.input} />
        <span className={styles.check}><Icon name="check" size={16} /></span>
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
