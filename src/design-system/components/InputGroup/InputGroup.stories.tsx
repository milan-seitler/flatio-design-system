import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputGroup } from './InputGroup';
import { Select } from '../Select/Select';

const meta = {
  title: 'Components/InputGroup', component: InputGroup, tags: ['autodocs'],
  args: { label: 'Arrival date', children: <>
    <Select label="Day" hideLabel name="eventDay" placeholder="Day"><option value="12">12</option><option value="13">13</option></Select>
    <Select label="Month" hideLabel name="eventMonth" placeholder="Month"><option value="10">Oct</option><option value="11">Nov</option></Select>
    <Select label="Year" hideLabel name="eventYear" placeholder="Year"><option value="2026">2026</option><option value="2027">2027</option></Select>
  </> },
  argTypes: { children: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Give each child its own accessible label, even when visually hidden. The group does not provide cross-field validation or date logic.' } } },
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const WithValues: Story = {
  args: { children: <>
    <Select label="Day" hideLabel name="eventDay" defaultValue="12"><option value="12">12</option><option value="13">13</option></Select>
    <Select label="Month" hideLabel name="eventMonth" defaultValue="10"><option value="10">Oct</option><option value="11">Nov</option></Select>
    <Select label="Year" hideLabel name="eventYear" defaultValue="2026"><option value="2026">2026</option><option value="2027">2027</option></Select>
  </> },
};
