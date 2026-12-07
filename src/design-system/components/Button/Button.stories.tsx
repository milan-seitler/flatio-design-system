import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from './Button';
import comparison from './ButtonComparison.module.css';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Continue', variant: 'primary', size: 'normal', disabled: false, onClick: fn() },
  argTypes: {
    disabled: {
      control: 'boolean',
      type: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'danger'] },
    size: { control: 'select', options: ['small', 'normal', 'large'] },
  },

} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Save for later' } };
export const Outline: Story = { args: { variant: 'outline', children: 'Message host' } };
export const OutlineDisabled: Story = { args: { variant: 'outline', disabled: true, children: 'Message host' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Delete item' } };
export const Disabled: Story = { args: { disabled: true } };
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-24)', alignItems: 'center' }}>
      <Button {...args} size="small">Small</Button>
      <Button {...args} size="normal">Normal</Button>
      <Button {...args} size="large">Large</Button>
    </div>
  ),
};

const comparisonStates = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'pressed', label: 'Pressed' },
  { value: 'focus', label: 'Keyboard focus' },
  { value: 'disabled', label: 'Disabled' },
] as const;

export const StatesComparison: Story = {
  parameters: {
    controls: { include: ['size'] },
    pseudo: {
      hover: ['[data-button-state="hover"]', '[data-button-state="pressed"]'],
      active: '[data-button-state="pressed"]',
      focusVisible: ['[data-button-state="focus"]'],
    },
  },
  render: (args) => (
    <section aria-label="Button variants and states">
      <div className={comparison.scroll} role="region" aria-label="Scrollable button comparison" tabIndex={0}>
        <table className={comparison.table} aria-label={`Button variants and states · ${args.size} size`}>
          <thead>
            <tr>
              <th scope="col">Variant</th>
              {comparisonStates.map((state) => <th scope="col" key={state.value}>{state.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {(['primary', 'secondary', 'outline', 'danger'] as const).map((variant) => (
              <tr key={variant}>
                <th scope="row">{variant}</th>
                {comparisonStates.map((state) => (
                  <td key={state.value}>
                    <Button
                      {...args}
                      variant={variant}
                      disabled={state.value === 'disabled'}
                      data-button-state={state.value}
                    >Continue</Button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  ),
};
