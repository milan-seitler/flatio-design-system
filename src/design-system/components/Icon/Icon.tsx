import { iconRegistry } from '../../icons/registry';
import type { IconName } from '../../icons/registry';
import styles from './Icon.module.css';

export type { IconName } from '../../icons/registry';
export type IconProps = {
  name: IconName;
  size?: 12 | 16 | 20 | 24;
  className?: never;
  style?: never;
};

export function Icon({ name, size = 20 }: IconProps) {
  return <span aria-hidden="true" className={styles.icon} style={{
    width: size,
    height: size,
    maskImage: `url(${JSON.stringify(iconRegistry[name])})`,
  }} />;
}
