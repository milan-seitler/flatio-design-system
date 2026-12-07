import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button/Button';
import { TextLink } from '../components/TextLink/TextLink';
import { TextField } from '../components/TextField/TextField';
import { Select } from '../components/Select/Select';
import { Textarea } from '../components/Textarea/Textarea';
import { Checkbox } from '../components/Checkbox/Checkbox';
import { Switch } from '../components/Switch/Switch';
import { Stepper } from '../components/Stepper/Stepper';
import { SegmentedSwitch } from '../components/SegmentedSwitch/SegmentedSwitch';
import styles from './Focus.module.css';

function FocusExamples() {
  const [quantity, setQuantity] = useState(2);
  const [period, setPeriod] = useState('monthly');
  return <div className={styles.page}>
    <h1 id="focus-examples">Keyboard focus</h1>
    <p>Use Tab and Shift+Tab to move between controls; use arrow keys within the segmented switch. These are the shared components with real keyboard focus.</p>
    <ul>
      <li>Use the theme-aware neutral <code>color.focus</code> token. Keep the indicator visible, unclipped and free of layout shifts.</li>
      <li>Use a 2px ring following the control’s shape, with 2–3px separation. Text actions use a small radius; fields use a blue 2px inset border from color.border.active.</li>
      <li>Use <code>:focus-visible</code> for actions. Fields stay highlighted while editing, including after a mouse click. Focus is distinct from selection, hover and validation.</li>
      <li>Native disabled controls are skipped. A focus indicator must contrast at least 3:1 with adjacent colours.</li>
    </ul>
    <div className={styles.examples}>
      <section><h2>Buttons</h2><div className={styles.row}>
        <Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="danger">Danger</Button><Button disabled>Disabled</Button>
      </div></section>
      <section><h2>Text links</h2><div className={styles.row}>
        <TextLink href="#focus-examples">Navigation link</TextLink><TextLink>Action link</TextLink>
      </div></section>
      <section><h2>Fields</h2><div className={styles.fields}>
        <TextField label="Name" /><Select label="Country" defaultValue="cz"><option value="cz">Czechia</option><option value="pt">Portugal</option></Select>
        <Textarea label="Message" /><TextField label="Disabled field" disabled />
      </div></section>
      <section><h2>Selection controls</h2><div className={styles.row}>
        <Checkbox label="Send updates" /><Switch label="Reminders" />
        <Stepper label="Quantity" decrementLabel="Decrease quantity" incrementLabel="Increase quantity" value={quantity} onValueChange={setQuantity} min={1} max={4} />
        <div className={styles.segments}><SegmentedSwitch label="Time range" value={period} onValueChange={setPeriod} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]} /></div>
      </div></section>
    </div>
  </div>;
}

const meta = { title: 'Foundations/Focus', component: FocusExamples, parameters: { layout: 'fullscreen', controls: { disable: true } } } satisfies Meta<typeof FocusExamples>;
export default meta;
type Story = StoryObj<typeof meta>;
export const KeyboardFocus: Story = {};
