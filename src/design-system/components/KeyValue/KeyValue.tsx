import type { ComponentProps, ReactNode } from 'react';
import styles from './KeyValue.module.css';

export type KeyValueProps = Omit<ComponentProps<'dl'>, 'children' | 'className' | 'style'> & { className?: never; style?: never; label: ReactNode; value: ReactNode };

export function KeyValue({ label, value, ...props }: KeyValueProps) {
  return <dl {...props} className={styles.pair}><dt>{label}</dt><dd>{value}</dd></dl>;
}
