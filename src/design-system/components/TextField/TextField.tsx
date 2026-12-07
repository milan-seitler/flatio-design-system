import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Field, descriptionIds } from '../Field/Field';
import type { FieldProps } from '../Field/Field';
import { Icon } from '../Icon/Icon';
import styles from '../Field/Field.module.css';

export type TextFieldProps = Omit<ComponentProps<'input'>, 'size' | 'type' | 'prefix' | 'className' | 'style'> & FieldProps & {
  className?: never;
  style?: never;
  type?: 'text' | 'email' | 'tel' | 'password' | 'url' | 'search' | 'number' | 'date';
  prefix?: ReactNode;
};

export function TextField({ label, description, error, prefix, id, type = 'text', disabled, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const invalid = error ? true : ariaInvalid;
  return (
    <Field id={fieldId} label={label} description={description} error={error}>
      <div className={styles.control} data-invalid={invalid} data-disabled={disabled}>
        {prefix && <div className={styles.prefix}>{prefix}</div>}
        <input {...props} id={fieldId} type={type} disabled={disabled} aria-invalid={invalid} aria-describedby={descriptionIds(fieldId, description, error, describedBy)} className={styles.input} />
        {type === 'date' && <span className={styles.calendarIcon}><Icon name="calendar-day" size={16} /></span>}
      </div>
    </Field>
  );
}
