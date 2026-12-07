import { Icon } from '../Icon/Icon';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Field, descriptionIds } from '../Field/Field';
import type { FieldProps } from '../Field/Field';
import styles from '../Field/Field.module.css';

export type SelectProps = Omit<ComponentProps<'select'>, 'size' | 'multiple' | 'className' | 'style' | 'leading'> & FieldProps & { className?: never; style?: never; placeholder?: string; hideLabel?: boolean; leading?: ReactNode };

/** A single-choice native select. The browser owns its opened menu. */
export function Select({ label, hideLabel, leading, description, error, placeholder, children, id, disabled, value, defaultValue, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const invalid = error ? true : ariaInvalid;
  return (
    <Field id={fieldId} label={label} hideLabel={hideLabel} description={description} error={error}>
      <div className={styles.control} data-invalid={invalid} data-disabled={disabled}>
        {leading && <span className={styles.leading} aria-hidden="true">{leading}</span>}
        <select {...props} id={fieldId} disabled={disabled} value={value} defaultValue={defaultValue ?? (value === undefined && placeholder ? '' : undefined)} aria-invalid={invalid} aria-describedby={descriptionIds(fieldId, description, error, describedBy)} data-placeholder={Boolean(placeholder)} className={styles.select}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {children}
        </select>
        <span className={styles.chevron}><Icon name="angle-small-down" size={20} /></span>
      </div>
    </Field>
  );
}
