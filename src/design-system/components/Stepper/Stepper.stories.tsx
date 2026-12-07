import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Stepper } from './Stepper';
import type { StepperProps } from './Stepper';

const meta = {
  title: 'Components/Stepper', component: Stepper, tags: ['autodocs'],
  args: { width: 'responsive', label: 'Quantity', decrementLabel: 'Decrease quantity', incrementLabel: 'Increase quantity', value: 0, min: 0, max: 8, onValueChange: fn() },
  argTypes: { width: { control: 'radio', options: ['responsive', 'compact', 'full'] } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  render: function Render(args) {
    const [, updateArgs] = useArgs<StepperProps>();
    return <Stepper {...args} onValueChange={(value) => { updateArgs({ value }); args.onValueChange(value); }} />;
  },
  parameters: { docs: { description: { component: 'Use for numeric counts, not progress through steps. Responsive sizing fills containers up to 320px wide and stays compact in wider containers. Use compact or full to keep the width fixed to that layout choice.' } } },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const FullWidth: Story = { args: { width: 'full', value: 2 } };
export const Compact: Story = { args: { width: 'responsive', value: 2 } };
export const Bounded: Story = {
  args: { min: 1, max: 3, value: 1 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    const increment = canvas.getByRole('button', { name: 'Increase quantity' });
    const decrement = canvas.getByRole('button', { name: 'Decrease quantity' });
    await expect(decrement).toBeDisabled();
    await user.click(increment);
    await waitFor(() => expect(canvas.getByRole('status', { name: 'Quantity' })).toHaveTextContent('2'));
    await user.click(increment);
    await waitFor(() => expect(increment).toBeDisabled());
    await user.click(increment);
    await expect(canvas.getByRole('status', { name: 'Quantity' })).toHaveTextContent('3');
    await user.click(decrement);
    await waitFor(() => expect(canvas.getByRole('status', { name: 'Quantity' })).toHaveTextContent('2'));
    await user.click(decrement);
    await waitFor(() => expect(decrement).toBeDisabled());
    await expect(canvas.getByRole('status', { name: 'Quantity' })).toHaveTextContent('1');
  },
};
export const Disabled: Story = { args: { disabled: true, value: 2 } };

export const ResponsiveContainers: Story = {
  args: { width: 'responsive', value: 2 },
  render: function Containers(args) {
    const [, updateArgs] = useArgs<StepperProps>();
    return <div style={{ display: 'grid', gap: 'var(--space-24)' }}>
      {[280, 420].map(containerWidth => <div key={containerWidth} style={{ width: containerWidth, maxWidth: '100%' }}>
        <Stepper {...args} label={`Container ${containerWidth}px`} onValueChange={value => { updateArgs({ value }); args.onValueChange(value); }} />
      </div>)}
    </div>;
  },
};
