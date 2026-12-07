import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import typeStyles from './typography.module.css';
import styles from './TypographyCatalogue.module.css';

const weights = [{ name: 'Regular', className: '' }, { name: 'Demibold', className: typeStyles.demibold }, { name: 'Bold', className: typeStyles.bold }, { name: 'Underline', className: typeStyles.underline }];
const groups = [
  { id: 'titles', label: 'Titles', recipes: [{ name: 'Title/Title 1', className: typeStyles.title1 }, { name: 'Title/Title 2', className: typeStyles.title2 }] },
  ...([{ id: 'extra-small', label: 'Extra Small', className: typeStyles.textExtraSmall }, { id: 'small', label: 'Small', className: typeStyles.textSmall }, { id: 'normal', label: 'Normal', className: typeStyles.textNormal }, { id: 'large', label: 'Large', className: typeStyles.textLarge }].map(size => ({ id: size.id, label: `Text / ${size.label}`, recipes: weights.map(weight => ({ name: `Text/${size.label}/${weight.name}`, className: [size.className, weight.className].filter(Boolean).join(' ') })) }))),
];
type Group = 'all' | 'titles' | 'extra-small' | 'small' | 'normal' | 'large';

function TypographyCatalogue({ group }: { group: Group }) {
  const root = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Record<string, { pixels: string; relative: string }>>({});
  useEffect(() => {
    const rootSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const number = (value: number) => Number(value.toFixed(4));
    setMetrics(Object.fromEntries([...root.current!.querySelectorAll<HTMLElement>('[data-type-preview]')].map(element => {
      const computed = getComputedStyle(element);
      return [element.dataset.typePreview!, {
        pixels: `${computed.fontSize} / ${computed.lineHeight} · ${computed.fontWeight}${computed.textDecorationLine === 'underline' ? ' · underline' : ''}`,
        relative: `${number(Number.parseFloat(computed.fontSize) / rootSize)}rem / ${number(Number.parseFloat(computed.lineHeight) / rootSize)}rem`,
      }];
    })));
  }, [group]);
  return <div ref={root}>
    <h1>Typography</h1>
    <p>Extra Small is for short secondary labels; use Small or larger for descriptions and longer text.</p>
    <p>The default interface text is Text/Normal (16/24 px at the standard 16 px root). Small is for supporting text; Large is for larger text. The root follows the browser font preference, so pixel sizes increase when that preference is larger.</p>
    <p>Choose heading elements for document structure independently of style names. Underline uses Demibold; use TextLink for interactive links. Text/Large and Large TextLink share the same 18/24 px recipe at the standard 16 px root.</p>
    {groups.filter(item => group === 'all' || item.id === group).map(item => <section key={item.id}>
      <h2>{item.label}</h2>
      <div className={styles.grid}>{item.recipes.map(recipe => <article className={styles.tile} key={recipe.name}>
        <code>{recipe.name}</code><small className={styles.metrics}>{metrics[recipe.name]?.pixels}</small><small className={`${styles.metrics} ${styles.relative}`}>{metrics[recipe.name]?.relative}</small>
        <p data-type-preview={recipe.name} className={[recipe.className, styles.preview].join(' ')}>Keep your notes, tasks, and upcoming events together in one place.</p>
      </article>)}</div>
    </section>)}
  </div>;
}
const meta = { title: 'Foundations/Typography', component: TypographyCatalogue, args: { group: 'all' }, parameters: { controls: { disable: true } } } satisfies Meta<typeof TypographyCatalogue>;
export default meta;
type Story = StoryObj<typeof meta>;
export const AllStyles: Story = {};
export const Titles: Story = { args: { group: 'titles' } };
export const TextExtraSmall: Story = { args: { group: 'extra-small' } };
export const TextSmall: Story = { args: { group: 'small' } };
export const TextNormal: Story = { args: { group: 'normal' } };
export const TextLarge: Story = { args: { group: 'large' } };
