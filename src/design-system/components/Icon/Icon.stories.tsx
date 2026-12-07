import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import type { IconName } from './Icon';
import { iconRegistry } from '../../icons/registry';
import { Button } from '../Button/Button';

const meta = {
  title: 'Components/Icon', component: Icon, tags: ['autodocs'],
  args: { name: 'home', size: 20 },
  argTypes: {
    name: { control: 'select', options: Object.keys(iconRegistry) as IconName[] },
    size: { control: 'radio', options: [12, 16, 20, 24] },
  },
  parameters: { docs: { description: { component: 'Icons inherit the surrounding text colour and are decorative. Give icon-only controls an accessible name on the button or link.' } } },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Sizes: Story = {
  render: args => <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-24)' }}>
    {([12, 16, 20, 24] as const).map(size => <div key={size}><Icon {...args} size={size} /> {size}px</div>)}
  </div>,
};
export const InContext: Story = {
  render: args => <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-24)' }}>
    <Button variant="secondary"><Icon {...args} />Home</Button>
    <span style={{ color: 'var(--color-text-secondary)' }}><Icon {...args} /> Secondary text</span>
    <span style={{ color: 'var(--color-danger-text)' }}><Icon {...args} /> Danger text</span>
  </div>,
};
