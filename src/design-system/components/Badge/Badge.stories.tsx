import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, type BadgeType } from './Badge';

const types: BadgeType[] = ['brand', 'neutral', 'success', 'warning', 'danger', 'info'];
const meta = {
  title: 'Components/Badge', component: Badge, tags: ['autodocs'],
  args: { children: 'New', type: 'brand', variant: 'dark', size: 'small', shape: 'rounded' },
  argTypes: {
    type: { control: 'select', options: types },
    variant: { control: 'select', options: ['light', 'dark'] },
    size: { control: 'select', options: ['small', 'large'] },
    shape: { control: 'select', options: ['rounded', 'circle'] },
  },
  parameters: { docs: { description: { component: 'Give numeric badges context in surrounding text or the parent’s accessible name; a badge alone does not announce updates.' } } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = {
  render: () => <div style={{ display: 'grid', gap: 'var(--space-16)' }}>{types.map(type => <div key={type} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-12)', alignItems: 'center' }}><Badge type={type} variant="light" size="small">{type}</Badge><Badge type={type} variant="dark" size="small">{type}</Badge><Badge type={type} variant="light" size="large">{type}</Badge><Badge type={type} variant="dark" size="large">{type}</Badge></div>)}</div>,
};
export const Counts: Story = {
  render: () => <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-12)', alignItems: 'center' }}><Badge shape="circle">1</Badge><Badge type="danger" shape="circle">1</Badge><Badge type="danger" size="large" shape="circle">12</Badge><Badge type="danger">99+</Badge></div>,
};

export const WithIcon: Story = {
  args: { icon: 'clock-five', children: '3 h 52 min left', type: 'neutral', variant: 'light', size: 'large' },
};

export const IconSizes: Story = {
  render: () => <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
    <Badge icon="clock-five" type="warning" variant="light" size="small">3 h 52 min left</Badge>
    <Badge icon="clock-five" type="warning" variant="light" size="large">3 h 52 min left</Badge>
  </div>,
};
