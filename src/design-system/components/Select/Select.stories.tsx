import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { Select } from './Select';
import type { SelectProps } from './Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Country', placeholder: 'Choose a country', onChange: fn(),
    children: <><option value="cz">Czechia</option><option value="pt">Portugal</option><option value="es">Spain</option></>,
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  argTypes: { children: { control: false }, leading: { control: false } },
  parameters: { docs: { description: { component: 'Required fields have no visual marker. Since most fields are required, mark optional fields with “(optional)” in the label. Keep native required for validation and accessibility.' } } },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithLeadingIcon: Story = { args: { leading: <Icon name="marker" size={20} /> } };
export const WithValue: Story = { args: { defaultValue: 'cz' } };
export const Error: Story = { args: { required: true, error: 'Choose your country.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'cz' } };

function ControlledSelect(args: SelectProps) {
  const [country, setCountry] = useState('cz');
  return (
    <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
      <Select {...args} value={country} onChange={(event) => { setCountry(event.target.value); args.onChange?.(event); }} />
      <output>Selected: {country || 'none'}</output>
      <Button variant="secondary" onClick={() => setCountry('')}>Clear selection</Button>
    </div>
  );
}
export const Controlled: Story = { render: (args) => <ControlledSelect {...args} /> };

export const Optional: Story = { args: { label: 'Preferred country (optional)', required: false } };
