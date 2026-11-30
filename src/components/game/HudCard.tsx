import type { ReactNode } from 'react';
import { Panel } from '../ui/Panel';
import { cx } from '../../utils/classNames';
import styles from './HudCard.module.css';

interface HudCardProps {
  label: string;
  className?: string;
  children: ReactNode;
}

export const HudCard = ({ label, className, children }: HudCardProps) => (
  <Panel className={cx(styles.card, className)}>
    <span className={styles.label}>{label}</span>
    <div className={styles.content}>{children}</div>
  </Panel>
);
