import { useId, useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Tabs.module.css';

export type TabItem<T extends string = string> = { value: T; label: string };
export type TabsProps<T extends string = string> = {
  className?: never;
  style?: never;
  label: string;
  items: readonly TabItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  children: ReactNode;
};

/** Controlled tabs for immediately available content; arrow keys activate the next panel. */
export function Tabs<T extends string>({ label, items, value, onValueChange, children }: TabsProps<T>) {
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const indicator = useRef<HTMLSpanElement>(null);
  const selected = items.findIndex(item => item.value === value);
  useLayoutEffect(() => {
    const button = buttons.current[selected];
    const line = indicator.current;
    if (!button || !line) return;
    const update = () => {
      line.style.transform = `translateX(${button.offsetLeft}px)`;
      line.style.width = `${button.offsetWidth}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    buttons.current.forEach(item => { if (item) observer.observe(item); });
    return () => observer.disconnect();
  }, [selected, items]);
  if (selected === -1) throw new Error('Tabs value must match one of its items.');

  return <div>
    <div role="tablist" aria-label={label} className={styles.list}>
      {items.map((item, index) => <button
        key={item.value}
        ref={element => { buttons.current[index] = element; }}
        id={`${id}-tab-${index}`}
        role="tab"
        type="button"
        aria-selected={index === selected}
        aria-controls={`${id}-panel-${index}`}
        tabIndex={index === selected ? 0 : -1}
        className={styles.tab}
        onClick={() => onValueChange(item.value)}
        onKeyDown={event => {
          const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
          let next: number;
          switch (event.key) {
            case 'ArrowRight': next = (index + (rtl ? -1 : 1) + items.length) % items.length; break;
            case 'ArrowLeft': next = (index + (rtl ? 1 : -1) + items.length) % items.length; break;
            case 'Home': next = 0; break;
            case 'End': next = items.length - 1; break;
            default: return;
          }
          event.preventDefault();
          onValueChange(items[next].value);
          buttons.current[next]?.focus({ preventScroll: true });
          buttons.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }}
      >{item.label}</button>)}
      <span ref={indicator} className={styles.indicator} aria-hidden="true" />
    </div>
    {items.map((item, index) => <div
      key={item.value}
      role="tabpanel"
      id={`${id}-panel-${index}`}
      aria-labelledby={`${id}-tab-${index}`}
      hidden={index !== selected}
      tabIndex={0}
      className={styles.panel}
    >{index === selected ? children : null}</div>)}
  </div>;
}
