import { Icon } from '../Icon/Icon';
import { useId } from 'react';
import styles from './Stepper.module.css';

export type StepperProps = {
  className?: never;
  style?: never;
  label: string;
  decrementLabel: string;
  incrementLabel: string;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  width?: 'compact' | 'full' | 'responsive';
  disabled?: boolean;
  name?: string;
};

/** Controlled integer count. The parent owns the value, bounds and form reset. */
export function Stepper({ label, decrementLabel, incrementLabel, value, onValueChange, min = 0, max = Infinity, width = 'responsive', disabled = false, name }: StepperProps) {
  const labelId = useId();
  return (
    <div className={styles.field}>
      <span id={labelId} className={styles.label}>{label}</span>
      <div role="group" aria-labelledby={labelId} className={[styles.stepper, styles[width]].join(' ')}>
        <button type="button" className={styles.button} aria-label={decrementLabel} disabled={disabled || value <= min} onClick={() => onValueChange(Math.max(min, value - 1))}><Icon name="minus-small" /></button>
        <output aria-live="polite" aria-label={label} className={styles.value}>{value}</output>
        <button type="button" className={styles.button} aria-label={incrementLabel} disabled={disabled || value >= max} onClick={() => onValueChange(Math.min(max, value + 1))}><Icon name="plus-small" /></button>
      </div>
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </div>
  );
}
