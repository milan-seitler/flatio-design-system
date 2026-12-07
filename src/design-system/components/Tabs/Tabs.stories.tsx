import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Tabs } from './Tabs';
import type { TabsProps } from './Tabs';

const items = ['Overview', 'Activity', 'Files'].map(value => ({ value, label: value }));
const meta = {
  title: 'Components/Tabs', component: Tabs, tags: ['autodocs'],
  args: { label: 'Project sections', items, value: 'Overview', onValueChange: fn(), children: 'Section content' },
  argTypes: { items: { control: false }, value: { control: 'radio', options: items.map(item => item.value) } },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
  render: function Render(args) {
    const [, updateArgs] = useArgs<TabsProps>();
    return <Tabs {...args} onValueChange={value => { updateArgs({ value }); args.onValueChange(value); }}>
      <p>{args.value} content</p>{args.children}
    </Tabs>;
  },
  parameters: { docs: { description: { component: 'Use for sections of the same context. Use navigation links for destinations on separate pages.' } } },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const overview = canvas.getByRole('tab', { name: 'Overview' });
    overview.focus();
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    await user.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Activity' })).toHaveFocus();
    await waitFor(() => expect(canvas.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'true'));
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Activity content'));
    await user.keyboard('{End}');
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Files content'));
    await user.keyboard('{ArrowRight}');
    await expect(overview).toHaveFocus();
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Overview content'));
    await user.click(canvas.getByRole('tab', { name: 'Files' }));
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Files content'));
  },
};
export const Narrow: Story = { decorators: [(Story) => <div style={{ maxWidth: 240 }}><Story /></div>] };
