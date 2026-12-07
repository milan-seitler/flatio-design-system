import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { SegmentedSwitch } from './SegmentedSwitch';
import type { SegmentedSwitchProps } from './SegmentedSwitch';

const meta = {
  title: 'Components/SegmentedSwitch', component: SegmentedSwitch, tags: ['autodocs'],
  args: {
    label: 'Time range', value: 'upcoming', onValueChange: fn(),
    options: [{ value: 'upcoming', label: 'Upcoming' }, { value: 'current', label: 'Current' }, { value: 'past', label: 'Past' }],
  },
  argTypes: { options: { control: false }, value: { control: 'radio', options: ['upcoming', 'current', 'past'] } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  render: function Render(args) {
    const [, updateArgs] = useArgs<SegmentedSwitchProps>();
    return <SegmentedSwitch {...args} onValueChange={(value) => { updateArgs({ value }); args.onValueChange(value); }} />;
  },
  parameters: { docs: { description: { component: 'Use for mutually exclusive choices, not content-panel tabs.' } } },
} satisfies Meta<typeof SegmentedSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    await user.click(canvas.getByRole('radio', { name: 'Past' }));
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Past' })).toBeChecked());
    await user.click(canvas.getByRole('radio', { name: 'Past' }));
    await expect(canvas.getAllByRole('radio').filter(radio => (radio as HTMLInputElement).checked)).toHaveLength(1);
    await user.keyboard('{ArrowLeft}');
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Current' })).toBeChecked());
  },
};
export const TwoOptions: Story = {
  args: { label: 'View mode', value: 'grid', options: [{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }] },
  argTypes: { value: { control: 'radio', options: ['grid', 'list'] } },
};
export const Disabled: Story = { args: { disabled: true } };
