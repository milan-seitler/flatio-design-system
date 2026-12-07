import { useId } from 'react';
import type { ComponentProps } from 'react';
import { Field, descriptionIds } from '../Field/Field';
import type { FieldProps } from '../Field/Field';
import styles from '../Field/Field.module.css';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'className' | 'style'> & FieldProps;

export function Textarea({ label, description, error, id, disabled, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const invalid = error ? true : ariaInvalid;
  return (
    <Field id={fieldId} label={label} description={description} error={error}>
      <textarea {...props} id={fieldId} disabled={disabled} data-invalid={invalid} aria-invalid={invalid} aria-describedby={descriptionIds(fieldId, description, error, describedBy)} className={[styles.control, styles.textarea].filter(Boolean).join(' ')} />
    </Field>
  );
}
