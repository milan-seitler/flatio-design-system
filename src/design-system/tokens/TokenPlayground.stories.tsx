import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import coreSource from './core.css?raw';
import semanticSource from './semantic.css?raw';
import { Button } from '../components/Button/Button';
import { TextLink } from '../components/TextLink/TextLink';
import { TextField } from '../components/TextField/TextField';
import { Select } from '../components/Select/Select';
import { Textarea } from '../components/Textarea/Textarea';
import { Checkbox } from '../components/Checkbox/Checkbox';
import { Switch } from '../components/Switch/Switch';
import { Stepper } from '../components/Stepper/Stepper';
import { SegmentedSwitch } from '../components/SegmentedSwitch/SegmentedSwitch';
import { InputGroup } from '../components/InputGroup/InputGroup';
import { Badge } from '../components/Badge/Badge';
import { Divider } from '../components/Divider/Divider';
import { KeyValue } from '../components/KeyValue/KeyValue';
import styles from './TokenPlayground.module.css';

const coreTokens = [...coreSource.matchAll(/(--core-color-[\w-]+)\s*:/g)].map(match => match[1]);
const themeRecipes = Object.fromEntries(['light', 'dark'].map(theme => [theme, Object.fromEntries(
  [...semanticSource.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selector]) => selector.includes(':root') || selector.includes(`[data-theme="${theme}"]`))
    .flatMap(([, , body]) => [...body.matchAll(/(--color-[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])),
)]));
const tokenLabel = (name: string) => name.slice(2).replaceAll('-', '.');

function TokenPlayground({ theme }: { theme: string }) {
  const [overrides, setOverrides] = useState<Record<string, Record<string, string>>>({});
  const pickerId = useId();
  const [quantity, setQuantity] = useState(2);
  const [period, setPeriod] = useState('monthly');
  const recipes = themeRecipes[theme];
  const changes = overrides[theme] ?? {};
  const previewTokens = { ...recipes, ...Object.fromEntries(Object.entries(changes).map(([name, core]) => [name, `var(${core})`])) };
  return <div className={styles.page}>
    <h1>Semantic token playground</h1>
    <p>Changes affect only the examples below. Switch themes in the toolbar; each theme keeps its own edits until this preview reloads.</p>
    <Button variant="outline" disabled={!Object.keys(changes).length} onClick={() => setOverrides(current => ({ ...current, [theme]: {} }))}>Reset {theme} theme</Button>
    <div className={styles.editor} aria-label="Semantic token mappings">
      {Object.entries(recipes).map(([name, recipe]) => <div key={name} className={styles.mapping}>
        <div className={styles.picker}>
          <button type="button" className={styles.pickerTrigger} aria-label={tokenLabel(name)} popoverTarget={`${pickerId}-${name}`}>
            <strong>{tokenLabel(name)}</strong>
            <span className={styles.choice}><span aria-hidden="true" className={styles.swatch} style={{ background: changes[name] ? `var(${changes[name]})` : recipe }} />{changes[name] ? tokenLabel(changes[name]) : `Default: ${recipe}`}</span>
          </button>
          <div className={styles.palette} id={`${pickerId}-${name}`} popover="auto" aria-label={`Core colours for ${tokenLabel(name)}`}>
            {['', ...coreTokens].map(core => <button type="button" key={core} aria-pressed={(changes[name] ?? '') === core} onClick={event => {
              setOverrides(current => {
                const next = { ...current[theme] };
                if (core) next[name] = core; else delete next[name];
                return { ...current, [theme]: next };
              });
              (event.currentTarget.closest('[popover]') as HTMLElement).hidePopover();
              event.currentTarget.closest(`.${styles.picker}`)!.querySelector<HTMLButtonElement>('button[popovertarget]')!.focus();
            }}>
              <span aria-hidden="true" className={styles.swatch} style={{ background: core ? `var(${core})` : recipe }} />
              {core ? tokenLabel(core).replace('core.color.', '') : 'Default'}
            </button>)}
          </div>
        </div>
      </div>)}
    </div>
    <div className={styles.preview} style={previewTokens as CSSProperties} data-theme={theme}>
      <h2>Live components</h2>
      <section><h3>Buttons</h3><div className={styles.row}>
        {(['primary', 'secondary', 'outline', 'danger'] as const).map(variant => <Button key={variant} variant={variant}>{variant}</Button>)}
        <Button disabled>Disabled</Button><Button variant="outline" disabled>Disabled outline</Button>
      </div></section>
      <section><h3>Text links</h3><div className={styles.row}>
        <TextLink href="#token-preview-details">Navigation link</TextLink><TextLink>Action link</TextLink><TextLink variant="brand">Brand link</TextLink>
      </div></section>
      <section><h3>Fields and input group</h3><div className={styles.fields}>
        <TextField label="Name" placeholder="Your name" description="As shown on your ID." />
        <TextField label="E-mail" error="Enter a valid e-mail." defaultValue="alex" />
        <Select label="Country" defaultValue="cz"><option value="cz">Czechia</option><option value="pt">Portugal</option></Select>
        <TextField label="Disabled field" disabled defaultValue="Unavailable" />
        <Textarea label="Message" placeholder="Your message" />
        <InputGroup label="Event date"><Select label="Day" hideLabel defaultValue="1"><option value="1">1</option><option value="2">2</option></Select><Select label="Month" hideLabel defaultValue="oct"><option value="oct">October</option><option value="nov">November</option></Select></InputGroup>
      </div></section>
      <section><h3>Selection controls</h3><div className={styles.row}>
        <Checkbox label="Updates" /><Checkbox label="Selected" defaultChecked /><Checkbox label="Disabled" disabled />
        <Switch label="Reminders" /><Switch label="Enabled" defaultChecked />
        <Stepper label="Quantity" decrementLabel="Decrease quantity" incrementLabel="Increase quantity" value={quantity} onValueChange={setQuantity} min={1} max={4} />
        <div className={styles.segments}><SegmentedSwitch label="Time range" value={period} onValueChange={setPeriod} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]} /></div>
      </div></section>
      <section id="token-preview-details"><h3>Badges, key value and dividers</h3><div className={styles.row}>
        <Badge>Brand</Badge><Badge type="danger">Danger</Badge><Badge shape="circle">3</Badge><KeyValue label="Starts" value="15 June 2030" />
      </div><Divider /><Divider variant="section" /></section>
      <section><h3>Semantic surfaces</h3><div className={styles.fields}>
        {(['success', 'warning', 'danger', 'info'] as const).map(tone => <div key={tone} className={styles.feedback} style={{ background: `var(--color-${tone}-surface)`, color: `var(--color-${tone}-text)`, borderColor: `var(--color-${tone}-border)` }}>{tone} feedback</div>)}
      </div></section>
    </div>
  </div>;
}

const meta = {
  title: 'Playground/Semantic tokens', component: TokenPlayground,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { theme: 'light' },
  render: (args, context) => <TokenPlayground {...args} theme={context.globals.theme} />,
} satisfies Meta<typeof TokenPlayground>;
export default meta;
type Story = StoryObj<typeof meta>;
export const LiveMapping: Story = {};
