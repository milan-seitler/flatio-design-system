import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button/Button';
import styles from './Motion.module.css';

const examples = [
  { label: 'Fast · standard', duration: 'fast', easing: 'standard', usage: 'Hover, borders and underline.' },
  { label: 'Normal · standard', duration: 'normal', easing: 'standard', usage: 'Switch thumbs and selected indicators.' },
  { label: 'Normal · enter', duration: 'normal', easing: 'enter', usage: 'An element arriving into view.' },
  { label: 'Normal · exit', duration: 'normal', easing: 'exit', usage: 'An element leaving view.' },
] as const;

function MotionExamples() {
  const [moved, setMoved] = useState(false);
  return <div className={styles.catalogue}>
    <h1>Motion</h1>
    <p>Shared timing and easing. Components define what moves. Reduced motion shows the final state immediately.</p>
    <Button onClick={() => setMoved(value => !value)}>Compare transitions</Button>
    <div className={styles.grid}>
      {examples.map(example => <section className={styles.card} key={example.label}>
        <h2>{example.label}</h2>
        <p>{example.usage}</p>
        <code>motion.duration.{example.duration}<br />motion.easing.{example.easing}</code>
        <div className={styles.track}>
          <span className={styles.dot} data-moved={moved} style={{
            transitionDuration: `var(--motion-duration-${example.duration})`,
            transitionTimingFunction: `var(--motion-easing-${example.easing})`,
          }} />
        </div>
      </section>)}
    </div>
  </div>;
}

const meta = { title: 'Foundations/Motion', component: MotionExamples } satisfies Meta<typeof MotionExamples>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
