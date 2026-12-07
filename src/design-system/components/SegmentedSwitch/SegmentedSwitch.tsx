import { useId } from 'react';
import type { CSSProperties } from 'react';
import styles from './SegmentedSwitch.module.css';

export type SegmentedOption = { value: string; label: string };
export type SegmentedSwitchProps = {
  className?: never;
  style?: never;
  label: string;
  options: readonly [SegmentedOption, ...SegmentedOption[]];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
};

/** A controlled radio group: value must always identify one of its options. */
export function SegmentedSwitch({ label, options, value, onValueChange, name, disabled = false }: SegmentedSwitchProps) {
  const generatedName = useId();
  const selectedIndex = options.findIndex(option => option.value === value);
  if (selectedIndex === -1) throw new Error('SegmentedSwitch value must match one of its options.');
  return (
    <div role="radiogroup" aria-label={label} aria-disabled={disabled} className={styles.group} data-disabled={disabled} style={{ '--segment-count': options.length, '--selected-index': selectedIndex } as CSSProperties}>
      <span className={styles.indicator} aria-hidden="true" />
      {options.map(option => (
        <label key={option.value} className={styles.option}>
          <input type="radio" name={name ?? generatedName} value={option.value} checked={value === option.value} disabled={disabled} onChange={() => onValueChange(option.value)} className={styles.input} />
          <span className={styles.text}>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
