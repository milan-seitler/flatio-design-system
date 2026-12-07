import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyValue } from './KeyValue';

const meta = {
  title: 'Components/KeyValue', component: KeyValue, tags: ['autodocs'],
  args: { label: 'Starts', value: '15 June 2030' },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof KeyValue>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LongValue: Story = { args: { label: 'Category', value: 'Workshops and community events' } };
export const RichValue: Story = { args: { value: <><time dateTime="2030-06-15">15 June 2030</time><br />From 15:00</> } };
