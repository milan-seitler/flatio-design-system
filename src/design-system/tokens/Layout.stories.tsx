import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { layoutBreakpoints } from './layout';
import layoutSource from './layout.css?raw';
import styles from './Layout.module.css';

const names = [...new Set([...layoutSource.matchAll(/(--layout-[\w-]+)\s*:/g)].map(match => match[1]))];

function LayoutOverview() {
  const root = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const update = () => {
      const computed = getComputedStyle(root.current!);
      setValues(Object.fromEntries(names.map(name => [name, computed.getPropertyValue(name).trim()])));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return <div ref={root} className={styles.page}>
    <h1>Layout</h1>
    <p>Default content is fluid up to 1140px, excluding navigation and outer gutters. Center it in the available area beside the sidebar. Use narrow for standalone forms and wide only when content needs more space.</p>
    <div className={styles.tables}>
      <section><h2>Layout tokens</h2><table><thead><tr><th>Token</th><th>Current value</th></tr></thead><tbody>
        {names.map(name => <tr key={name}><td><code>{name}</code></td><td>{values[name]}</td></tr>)}
      </tbody></table></section>
      <section><h2>Viewport breakpoints</h2><table><thead><tr><th>Bootstrap tier</th><th>From</th></tr></thead><tbody>
        {layoutBreakpoints.map(point => <tr key={point.name}><td>{point.name}</td><td>{point.min}px</td></tr>)}
      </tbody></table><p>Gutters: 16px below md, 24px from md, 32px from xl. Breakpoints measure the viewport; columns must also fit the space remaining after navigation. Existing product-specific collapse thresholds remain in place.</p></section>
    </div>
    <h2>Content beside navigation</h2>
    <div className={styles.shell}>
      <aside className={styles.sidebar}>Navigation<br />{values['--layout-sidebar-width']}</aside>
      <div className={styles.area}><div className={styles.content}>
        <h3>Content · maximum {values['--layout-content-max']}</h3>
        <div className={styles.columns}><div className={styles.block}>Main content</div><div className={styles.block}>Side panel</div></div>
      </div></div>
    </div>
  </div>;
}

const meta = { title: 'Foundations/Layout', component: LayoutOverview, parameters: { layout: 'fullscreen', controls: { disable: true } } } satisfies Meta<typeof LayoutOverview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Overview: Story = {};
