import { useEffect, useId, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import coreSource from './core.css?raw';
import semanticSource from './semantic.css?raw';
import componentSource from './components.css?raw';
import styles from './Tokens.module.css';

type TokenKind = 'core' | 'semantic' | 'spacing' | 'radius' | 'elevation' | 'gradients' | 'component';
const tokens = [...new Set([...`${coreSource}\n${semanticSource}\n${componentSource}`.matchAll(/(--[\w-]+)\s*:/g)].map(match => match[1]))];
const prefixes: Record<TokenKind, string> = {
  core: '--core-color-', semantic: '--color-', spacing: '--space-',
  radius: '--radius-', elevation: '--elevation-', gradients: '--button-', component: '--button-',
};

const themeRecipes = Object.fromEntries(['light', 'dark'].map(theme => {
  const blocks = [...`${semanticSource}\n${componentSource}`.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  const declarations = blocks.filter(([ , selector]) => selector.includes(':root') || selector.includes(`[data-theme="${theme}"]`));
  return [theme, Object.fromEntries(declarations.flatMap(([, , body]) =>
    [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  ))];
}));

function coreRecipe(value: string, recipes: Record<string, string>): string {
  return value.replace(/var\((--[\w-]+)\)/g, (reference, name: string) =>
    recipes[name] ? coreRecipe(recipes[name], recipes) : reference,
  );
}

const semanticGroups = [
  { id: 'surfaces', title: 'Surfaces', description: 'Page backgrounds, cards and contrasting surfaces.', includes: (name: string) => name.startsWith('--color-surface-') },
  { id: 'text', title: 'Text & icons', description: 'Content hierarchy, placeholders, disabled and inverse content.', includes: (name: string) => name.startsWith('--color-text-') && name !== '--color-text-selected' },
  { id: 'borders', title: 'Borders & focus', description: 'Surface boundaries, control states and keyboard focus.', includes: (name: string) => (name.startsWith('--color-border-') && name !== '--color-border-selected') || name === '--color-focus' },
  { id: 'links', title: 'Links', description: 'Navigation links and their hover state.', includes: (name: string) => name.startsWith('--color-link-') },
  { id: 'interaction', title: 'Interaction & selection', description: 'Hover, pressed, disabled and selected appearances.', includes: (name: string) => name.startsWith('--color-background-') || name === '--color-text-selected' || name === '--color-border-selected' },
  { id: 'badges', title: 'Badges', description: 'Solid brand and attention badges, with the same colour pairs in both themes.', includes: (name: string) => name.startsWith('--color-badge-') },
  ...['success', 'warning', 'danger', 'info'].map(status => ({ id: status, title: `Status / ${status === 'info' ? 'Information' : status[0].toUpperCase() + status.slice(1)}`, description: 'Surface, text and border for this feedback state.', includes: (name: string) => name.startsWith(`--color-${status}-`) })),
];

function catalogueGroups(kind: TokenKind, names: string[]) {
  if (kind === 'core') {
    return [...new Set(names.map(name => name.slice(prefixes.core.length).split('-')[0]))].map(palette => ({
      id: palette, title: palette[0].toUpperCase() + palette.slice(1),
      description: `core.color.${palette} · light to dark`,
      names: names.filter(name => name.startsWith(`${prefixes.core}${palette}-`)).sort((a, b) => Number(a.split('-').at(-1)) - Number(b.split('-').at(-1))),
    }));
  }
  if (kind === 'semantic') return semanticGroups.map(group => ({ ...group, names: names.filter(group.includes) }));
  if (kind === 'component' || kind === 'gradients') return ['primary', 'secondary', 'danger'].map(action => ({
    id: action, title: `Button / ${action}`, description: 'Component-specific backgrounds and disabled colours.',
    names: names.filter(name => name.startsWith(`--button-${action}-`)),
  }));
  return [{ id: kind, title: '', description: '', names }];
}

function TokenCatalogue({ kind, theme }: { kind: TokenKind; theme: string }) {
  const root = useRef<HTMLDivElement>(null);
  const catalogueId = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const names = tokens.filter(name => name.startsWith(prefixes[kind]));
  const groups = catalogueGroups(kind, names);
  const grouped = kind === 'core' || kind === 'semantic' || kind === 'gradients' || kind === 'component';
  const recipes = themeRecipes[theme];
  useEffect(() => {
    const computed = getComputedStyle(root.current!);
    setValues(Object.fromEntries(tokens.map(name => [name, computed.getPropertyValue(name).trim()])));
  }, [kind, theme]);
  return (
    <div ref={root} className={styles.catalogue}>
      <h1>{({ core: 'Core colours', semantic: 'Semantic colours', spacing: 'Spacing', radius: 'Border radius', elevation: 'Elevation', gradients: 'Button colours', component: 'Component colours' })[kind]}</h1>
      {kind === 'radius' && <p>For size variants of the same component, consider a larger radius as height increases. Around 20–25% of height is a starting point, not a rule for every component; width changes alone do not require a different radius.</p>}
      {grouped && <nav className={styles.jumpLinks} aria-label="Token groups">{groups.map(group => <button type="button" key={group.id} onClick={() => root.current!.ownerDocument.getElementById(`${catalogueId}-${group.id}`)!.scrollIntoView({ block: 'start' })}>{group.title}<span>{group.names.length}</span></button>)}</nav>}
      {kind === 'semantic' && <p>Switch the theme to inspect its semantic colours. Check contrast against the actual background when using a token.</p>}
      {groups.map(group => <section key={group.id} id={`${catalogueId}-${group.id}`} className={grouped ? styles.group : undefined} aria-labelledby={grouped ? `${catalogueId}-${group.id}-title` : undefined}>
        {grouped && <><h2 id={`${catalogueId}-${group.id}-title`}>{group.title} <span className={styles.count}>{group.names.length} tokens</span></h2><p className={styles.description}>{group.description}</p></>}
        <div className={styles.grid}>
        {group.names.map(name => (
          <article key={name} className={styles.tile}>
            {(kind === 'core' || kind === 'semantic' || kind === 'component') && <div className={styles.paint} style={{ background: `var(${name})` }} />}
            {kind === 'gradients' && <div className={styles.paint} style={{ background: `var(${name})` }} />}
            {kind === 'spacing' && <div className={styles.space} style={{ width: `var(${name})` }} />}
            {kind === 'radius' && <div className={styles.radius} style={{ borderRadius: `var(${name})` }} />}
            {kind === 'elevation' && <div className={styles.elevation} style={{ boxShadow: `var(${name})` }}>Surface</div>}
            <code title={name}>{name.slice(2).replaceAll('-', '.')}</code>
            {(kind === 'semantic' || kind === 'component' || kind === 'gradients') && <small>
              <code>{recipes[name]}</code>
              {coreRecipe(recipes[name], recipes) !== recipes[name] && <code>→ {coreRecipe(recipes[name], recipes)}</code>}
            </small>}
            <small>{values[name]}</small>
          </article>
        ))}
        </div>
      </section>)}
    </div>
  );
}

const meta = {
  title: 'Foundations/Tokens',
  component: TokenCatalogue,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { kind: 'core', theme: 'light' },
  render: (args, context) => <TokenCatalogue {...args} theme={context.globals.theme} />,
} satisfies Meta<typeof TokenCatalogue>;
export default meta;
type Story = StoryObj<typeof meta>;
export const CoreColours: Story = {};
export const SemanticColours: Story = { args: { kind: 'semantic' } };
export const Spacing: Story = { args: { kind: 'spacing' } };
export const BorderRadius: Story = { args: { kind: 'radius' } };
export const Elevation: Story = { args: { kind: 'elevation' } };
export const ComponentColours: Story = { args: { kind: 'component' } };
export const Gradients: Story = { args: { kind: 'gradients' }, tags: ['!dev', '!autodocs'] };
