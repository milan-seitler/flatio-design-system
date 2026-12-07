import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon as SelectedIcon } from '../components/Icon/Icon';
import { iconRegistry, type IconName } from './registry';
import styles from './Icons.module.css';

function IconsCatalogue() {
  return <>
    <h1>Icons</h1>
    <div className={styles.grid}>{(Object.keys(iconRegistry) as IconName[]).map(name => <article className={styles.tile} key={name}><div className={styles.stage}><SelectedIcon name={name} size={24} /></div><code>{name}</code></article>)}</div>
  </>;
}
const meta = { title: 'Foundations/Icons', component: IconsCatalogue, parameters: { controls: { disable: true } } } satisfies Meta<typeof IconsCatalogue>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SelectedSet: Story = {};
