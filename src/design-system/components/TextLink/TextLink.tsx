import type { ComponentProps } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './TextLink.module.css';

type Appearance = { className?: never; style?: never; variant?: 'black' | 'brand'; size?: 'normal' | 'medium' | 'large'; iconLeft?: IconName; iconRight?: IconName };
type Navigation = Omit<ComponentProps<'a'>, 'href' | 'className' | 'style'> & { href: string };
type Action = Omit<ComponentProps<'button'>, 'className' | 'style'> & { href?: never };
export type TextLinkProps = Appearance & (Navigation | Action);

/** A destination renders an anchor; an action renders a native button. */
export function TextLink({ variant = 'black', size = 'medium', iconLeft, iconRight, children, ...props }: TextLinkProps) {
  const className = [styles.link, styles[variant], styles[size], (iconLeft || iconRight) && styles.withIcon].filter(Boolean).join(' ');
  const content = <>{iconLeft && <Icon name={iconLeft} size={size === 'normal' ? 16 : 20} />}{children}{iconRight && <Icon name={iconRight} size={size === 'normal' ? 16 : 20} />}</>;
  if (props.href !== undefined) return <a {...props} className={className}>{content}</a>;
  return <button {...props} type={props.type ?? 'button'} className={className}>{content}</button>;
}
