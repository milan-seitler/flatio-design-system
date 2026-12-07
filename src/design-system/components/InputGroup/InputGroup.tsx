import type { ComponentProps, ReactNode } from 'react';
import styles from './InputGroup.module.css';

export type InputGroupProps = Omit<ComponentProps<'fieldset'>, 'children' | 'className' | 'style'> & { className?: never; style?: never; label: string; children: ReactNode };

/** Shared legend and equal-width fields. Each child must retain its own accessible label. */
export function InputGroup({ label, children, ...props }: InputGroupProps) {
  return <fieldset {...props} className={styles.group}><legend className={styles.legend}>{label}</legend><div className={styles.fields}>{children}</div></fieldset>;
}
