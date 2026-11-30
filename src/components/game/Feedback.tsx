import { CircleAlert, Lightbulb, LoaderCircle } from 'lucide-react';
import { cx } from '../../utils/classNames';
import styles from './Feedback.module.css';

export type FeedbackTone = 'info' | 'loading' | 'error';

interface FeedbackProps {
  tone: FeedbackTone;
  message: string;
}

const ICONS = {
  info: Lightbulb,
  loading: LoaderCircle,
  error: CircleAlert,
};

export const Feedback = ({ tone, message }: FeedbackProps) => {
  const Icon = ICONS[tone];

  return (
    <div className={cx(styles.feedback, styles[tone])} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon size={22} className={styles.icon} aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
};
