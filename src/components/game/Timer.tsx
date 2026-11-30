import { TURN_SECONDS } from '../../game/rules';
import { cx } from '../../utils/classNames';
import styles from './Timer.module.css';

interface TimerProps {
  timeLeft: number;
  isRunning: boolean;
}

const RADIUS = 34;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const WARNING_SECONDS = 10;
const DANGER_SECONDS = 5;

export const Timer = ({ timeLeft, isRunning }: TimerProps) => {
  const isWarning = isRunning && timeLeft <= WARNING_SECONDS;
  const isDanger = isRunning && timeLeft <= DANGER_SECONDS;
  const progress = timeLeft / TURN_SECONDS;

  return (
    <div
      className={cx(styles.timer, !isRunning && styles.paused, isWarning && styles.warning, isDanger && styles.danger)}
      role="timer"
      aria-label={isRunning ? `Quedan ${timeLeft} segundos` : 'El reloj arranca con tu primera palabra'}
    >
      <svg className={styles.ring} viewBox="0 0 80 80" aria-hidden="true">
        <circle className={styles.track} cx="40" cy="40" r={RADIUS} />
        <circle
          className={styles.progress}
          cx="40"
          cy="40"
          r={RADIUS}
          style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE * (1 - progress) }}
        />
      </svg>
      <span className={styles.seconds} aria-hidden="true">
        {timeLeft}
      </span>
    </div>
  );
};
