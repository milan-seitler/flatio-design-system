import type { ComponentProps, ReactNode } from 'react';
import styles from './Switch.module.css';

export type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'size' | 'role' | 'className' | 'style'> & {
  className?: never;
  style?: never;
  label: ReactNode;
  showIcon?: boolean;
};

export function Switch({ label, showIcon = false, ...props }: SwitchProps) {
  return (
    <label className={styles.switch}>
      <span className={styles.control}>
        <input {...props} type="checkbox" role="switch" className={styles.input} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb}>{showIcon && <span className={styles.glyph} />}</span>
        </span>
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
