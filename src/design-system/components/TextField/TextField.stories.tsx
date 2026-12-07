import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { SearchSelect } from '../SearchSelect/SearchSelect';
import { TextField } from './TextField';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'First name', placeholder: 'Your first name', autoComplete: 'given-name', onChange: fn() },
  argTypes: { prefix: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
  parameters: { docs: { description: { component: 'Required fields have no visual marker. Since most fields are required, mark optional fields with “(optional)” in the label. Keep native required for validation and accessibility. Give interactive prefixes their own accessible label.' } } },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'Alex' } };
export const WithDescription: Story = { args: { description: 'Use the name on your ID.' } };
export const Error: Story = { args: { error: 'Enter your first name.', required: true } };
export const Disabled: Story = { args: { defaultValue: 'Alex', disabled: true } };
export const PhonePrefix: Story = {
  args: {
    label: 'Phone number', type: 'tel', autoComplete: 'tel-national', placeholder: 'Phone number',
    prefix: (
      <SearchSelect
        appearance="prefix"
        label="Country calling code"
        searchPlaceholder="Search country or code"
        defaultValue="cz"
        options={[
          { value: 'cz', label: 'Czechia', detail: '+420' },
          { value: 'pt', label: 'Portugal', detail: '+351' },
          { value: 'gb', label: 'United Kingdom', detail: '+44' },
        ]}
      />
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup({ document: canvasElement.ownerDocument });
    const phone = canvas.getByRole('textbox', { name: 'Phone number' });
    await user.type(phone, '2025550142');
    await user.click(canvas.getByRole('button', { name: /Country calling code/ }));
    const search = canvas.getByRole('combobox', { name: 'Search country or code' });
    await expect(search).toHaveFocus();
    await user.type(search, '+351');
    await expect(canvas.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: /Portugal, \+351/ })).toHaveFocus();
    await expect(phone).toHaveValue('2025550142');
    await user.click(canvas.getByRole('button', { name: /Country calling code/ }));
    await user.tab();
    await expect(phone).toHaveFocus();
    await expect(search).not.toBeVisible();
  },
};

export const Optional: Story = { args: { label: 'Middle name (optional)', required: false } };

export const DateOfBirth: Story = { args: { label: "Date of birth", type: "date", autoComplete: "bday", placeholder: undefined } };
