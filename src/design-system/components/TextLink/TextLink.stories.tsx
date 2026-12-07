import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TextLink } from './TextLink';

const meta = {
  title: 'Components/TextLink', component: TextLink, tags: ['autodocs'],
  args: { href: '#project-details', children: 'View project', variant: 'black', size: 'medium' },
  argTypes: { variant: { control: 'radio', options: ['black', 'brand'] }, size: { control: 'radio', options: ['normal', 'medium', 'large'] } },
  parameters: { docs: { description: { component: 'Use href for navigation and onClick without href for actions.' } } },
} satisfies Meta<typeof TextLink>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => <><TextLink {...args} /><section id="project-details" style={{ marginTop: 'var(--space-32)' }}><h2>Project details</h2><p>Fictional destination for this link.</p></section></>,
};
export const Brand: Story = { args: { variant: 'brand' } };
export const Sizes: Story = {
  render: (args) => <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-24)', alignItems: 'baseline' }}>{(['normal', 'medium', 'large'] as const).map(size => <TextLink {...args} key={size} size={size}>{size === 'normal' ? 'Normal' : size === 'medium' ? 'Medium' : 'Large'}</TextLink>)}</div>,
};

export const WithIcons: Story = {
  render: (args) => <div style={{ display: 'flex', gap: 'var(--space-24)', flexWrap: 'wrap' }}><TextLink {...args} iconLeft="angle-small-left">All projects</TextLink><TextLink {...args} iconRight="angle-small-right">View project</TextLink></div>,
};

export const Action: Story = {
  args: { href: undefined, children: 'View on map', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button', { name: 'View on map' });
    await expect(button).toHaveAttribute('type', 'button');
    button.focus();
    await userEvent.setup({ document: canvasElement.ownerDocument }).keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
