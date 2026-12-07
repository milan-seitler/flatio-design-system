import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Switch', component: Switch, tags: ['autodocs'],
  args: { label: 'Email reminders', showIcon: false, onChange: fn() },
  argTypes: { label: { control: 'text' } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const WithIcon: Story = { args: { showIcon: true } };
export const CheckedWithIcon: Story = { args: { showIcon: true, defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };
