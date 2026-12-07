import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { label: 'Message', placeholder: 'Write your message', onChange: fn() },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Required fields have no visual marker. Since most fields are required, mark optional fields with “(optional)” in the label. Keep native required for validation and accessibility.' } } },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'Hello, I expect to arrive around 3 pm.' } };
export const WithDescription: Story = { args: { description: 'Add any details the recipient should know.' } };
export const Error: Story = { args: { error: 'Introduce yourself before continuing.', required: true } };
export const Disabled: Story = { args: { defaultValue: 'Hello, I expect to arrive around 3 pm.', disabled: true } };

export const Optional: Story = { args: { label: 'Additional note (optional)', required: false } };
