import type { ReactNode } from 'react';
import styles from './Field.module.css';

export type FieldProps = {
  className?: never;
  style?: never;
  label: string;
  description?: ReactNode;
  error?: string;
};

/** Internal label/message layout shared by the three native field components. */
export function Field({ id, label, hideLabel = false, description, error, children }: FieldProps & { id: string; children: ReactNode; hideLabel?: boolean }) {
  return (
    <div className={styles.field}>
      <label className={hideLabel ? styles.hiddenLabel : styles.label} htmlFor={id}>{label}</label>
      {children}
      {description && <div id={`${id}-description`} className={styles.description}>{description}</div>}
      {error && <div id={`${id}-error`} className={styles.error}>{error}</div>}
    </div>
  );
}

export function descriptionIds(id: string, description: ReactNode, error: string | undefined, external?: string) {
  return [external, description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
}
