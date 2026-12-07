import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

const meta = {
  title: 'Components/Divider', component: Divider, tags: ['autodocs'],
  args: { variant: 'line' },
  argTypes: { variant: { control: 'radio', options: ['line', 'section'] } },
  render: (args) => <div style={{ maxWidth: 420 }}><p>Project details</p><Divider {...args} /><p>Settings</p></div>,
  parameters: { docs: { description: { component: 'Use for thematic breaks. Hide the separator from assistive technology only when it is purely decorative.' } } },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Line: Story = {};
export const Section: Story = { args: { variant: 'section' } };
