import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { SearchSelect } from './SearchSelect';

const meta = {
  title: 'Components/SearchSelect',
  component: SearchSelect,
  tags: ['autodocs'],
  args: {
    label: 'Country',
    searchPlaceholder: 'Search countries…',
    options: [
      { value: 'ax', label: 'Åland Islands' },
      { value: 'cz', label: 'Czechia' },
      { value: 'pt', label: 'Portugal' },
      { value: 'gb', label: 'United Kingdom' },
    ],
    onValueChange: fn(),
  },
  argTypes: { options: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Use for a long list of predefined choices. Use the prefix appearance inside a TextField for a secondary choice such as a calling code.' } } },
} satisfies Meta<typeof SearchSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'cz' } };
export const Disabled: Story = { args: { defaultValue: 'cz', disabled: true } };

export const KeyboardSelection: Story = {
  args: { name: 'country', required: true },
  render: (args) => <form><SearchSelect {...args} /></form>,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    const input = canvas.getByRole('combobox', { name: 'Country' });
    await user.click(input);
    await user.type(input, 'zzzz');
    await expect(canvas.getByRole('status')).toHaveTextContent('No results found.');
    await expect(input).toBeInvalid();
    await user.clear(input);
    await user.type(input, 'aland');
    await expect(canvas.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    await expect(input).toHaveValue('Åland Islands');
    await expect(input).toBeValid();
    await expect(canvasElement.querySelector('form')).toHaveFormValues({ country: 'ax' });
    await expect(input).toHaveFocus();
    await expect(args.onValueChange).toHaveBeenCalledWith('ax');
    await user.type(input, 'Portugal');
    await user.keyboard('{Escape}');
    await expect(input).toHaveValue('Åland Islands');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
  },
};
