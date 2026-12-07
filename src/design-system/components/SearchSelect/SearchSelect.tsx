import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Field, descriptionIds } from '../Field/Field';
import type { FieldProps } from '../Field/Field';
import field from '../Field/Field.module.css';
import { Icon } from '../Icon/Icon';
import styles from './SearchSelect.module.css';

export type SearchSelectOption = {
  value: string;
  label: string;
  leading?: ReactNode;
  detail?: string;
};

type SearchSelectProps = FieldProps & {
  options: readonly SearchSelectOption[];
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  appearance?: 'field' | 'prefix';
  required?: boolean;
};

function searchText(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
}

export function SearchSelect({
  label, description, error, options, name, value, defaultValue = '', onValueChange,
  appearance = 'field', placeholder = 'Choose', searchPlaceholder = 'Search…', required, disabled,
}: SearchSelectProps) {
  const id = useId();
  const anchorName = `--select-${id.replace(/[^a-zA-Z0-9-]/g, '')}`;
  const listId = `${id}-options`;
  const popupId = `${id}-popup`;
  const prefix = appearance === 'prefix';
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const selected = options.find((option) => option.value === (value ?? uncontrolledValue));
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const popupRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const search = searchText(query);
  const matches = search
    ? options.filter((option) => searchText(`${option.label} ${option.detail ?? ''}`).includes(search))
    : options;
  const activeOption = matches[activeIndex];
  const activeId = open && activeOption ? `${listId}-${encodeURIComponent(activeOption.value)}` : undefined;

  useEffect(() => {
    if (prefix) return;
    inputRef.current?.setCustomValidity(required && !selected ? 'Choose an option from the list.' : '');
  }, [prefix, required, selected]);

  useEffect(() => {
    const input = inputRef.current;
    if (!open && !prefix && input?.matches(':focus')) input.select();
  }, [open, prefix, selected]);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.children.item(activeIndex) as HTMLElement | null;
    if (!open || !list || !item) return;
    if (item.offsetTop < list.scrollTop) {
      list.scrollTop = item.offsetTop;
    } else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
    }
  }, [open, activeIndex, query]);

  function show(initialIndex: number) {
    const popup = popupRef.current;
    if (disabled || !popup || popup.matches(':popover-open')) return;
    setQuery('');
    setActiveIndex(initialIndex);
    popup.showPopover();
    setOpen(true);
    if (prefix) inputRef.current?.focus({ preventScroll: true });
  }

  function close(restoreFocus = false) {
    const popup = popupRef.current;
    if (popup?.matches(':popover-open')) popup.hidePopover();
    setOpen(false);
    if (restoreFocus) (prefix ? triggerRef.current : inputRef.current)?.focus({ preventScroll: true });
  }

  function select(option: SearchSelectOption, keepFocus = true) {
    if (value === undefined) setUncontrolledValue(option.value);
    onValueChange?.(option.value);
    close(keepFocus);
    if (!keepFocus) {
      inputRef.current?.blur();
      triggerRef.current?.blur();
    }
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      if (!open) {
        show(direction === 1 ? 0 : Math.max(0, options.length - 1));
      } else {
        setActiveIndex(Math.max(0, Math.min(matches.length - 1, activeIndex + direction)));
      }
    } else if (open && event.key === 'Enter') {
      event.preventDefault();
      if (activeOption) select(activeOption);
    } else if (open && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  }

  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === selected?.value));
  const input = (
    <input
      id={id}
      ref={inputRef}
      type="text"
      role="combobox"
      autoComplete="off"
      aria-label={prefix ? searchPlaceholder : undefined}
      aria-describedby={prefix ? undefined : descriptionIds(id, description, error)}
      aria-invalid={error ? true : undefined}
      aria-expanded={open}
      aria-controls={listId}
      aria-autocomplete="list"
      aria-activedescendant={activeId}
      required={!prefix && required}
      disabled={disabled}
      className={`${field.input} ${styles.searchInput}`}
      placeholder={prefix || open ? searchPlaceholder : placeholder}
      value={prefix || open ? query : selected?.label ?? ''}
      onFocus={(event) => { if (!open && !prefix) event.currentTarget.select(); }}
      onClick={() => { if (!prefix && !open) show(selectedIndex); }}
      onChange={(event) => {
        if (!open) show(0);
        setQuery(event.target.value);
        setActiveIndex(0);
      }}
      onKeyDown={onSearchKeyDown}
    />
  );

  return (
    <div
      className={prefix ? styles.prefix : styles.root}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {name && <input type="hidden" name={name} value={selected?.value ?? ''} disabled={disabled} />}
      {prefix ? (
        <button
          type="button"
          ref={triggerRef}
          className={styles.prefixTrigger}
          style={{ anchorName }}
          disabled={disabled}
          aria-label={[label, selected?.label, selected?.detail].filter(Boolean).join(', ')}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={popupId}
          onMouseDown={(event) => { if (open) event.preventDefault(); }}
          onClick={() => { if (open) close(true); else show(selectedIndex); }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              show(selectedIndex);
            }
          }}
        >
          {selected?.leading && <span className={styles.prefixLeading} aria-hidden="true">{selected.leading}</span>}
          {selected?.detail ?? selected?.label ?? placeholder}
          <Icon name="angle-small-down" size={20} />
        </button>
      ) : (
        <Field id={id} label={label} description={description} error={error}>
          <div className={field.control} style={{ anchorName }} data-invalid={Boolean(error)} data-disabled={disabled}>
            {selected?.leading && <span className={field.leading} aria-hidden="true">{selected.leading}</span>}
            {input}
            <span className={field.chevron}><Icon name="angle-small-down" size={20} /></span>
          </div>
        </Field>
      )}
      <div
        id={popupId}
        ref={popupRef}
        popover="auto"
        role={prefix ? 'dialog' : undefined}
        aria-label={prefix ? label : undefined}
        className={styles.popup}
        data-prefix={prefix}
        style={{ positionAnchor: anchorName }}
        onToggle={(event) => {
          if (event.newState === 'closed' && !event.currentTarget.matches(':popover-open')) setOpen(false);
        }}
      >
        {prefix && <div className={`${field.control} ${styles.popupSearch}`}>{input}</div>}
        <ul id={listId} ref={listRef} className={styles.options} role="listbox" aria-label={label} tabIndex={-1}>
          {open && matches.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${encodeURIComponent(option.value)}`}
              role="option"
              aria-selected={option.value === selected?.value}
              data-active={index === activeIndex}
              onMouseDown={(event) => event.preventDefault()}
              onClick={(event) => select(option, event.detail === 0)}
            >
              {option.leading && <span aria-hidden="true">{option.leading}</span>}
              <span>{option.label}</span>
              {option.detail && <span className={styles.optionDetail}>{option.detail}</span>}
            </li>
          ))}
        </ul>
        {open && matches.length === 0 && <div className={styles.empty} role="status">No results found.</div>}
      </div>
    </div>
  );
}
