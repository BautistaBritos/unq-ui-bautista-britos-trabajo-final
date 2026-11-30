import { Sparkles } from 'lucide-react';
import styles from './NextLetter.module.css';

interface NextLetterProps {
  letter: string | null;
}

export const NextLetter = ({ letter }: NextLetterProps) =>
  letter ? (
    // La key hace que la animación se repita cada vez que cambia la letra.
    <span key={letter} className={styles.tile} aria-label={`Letra ${letter.toLocaleUpperCase('es')}`}>
      {letter.toLocaleUpperCase('es')}
    </span>
  ) : (
    <span className={styles.free}>
      <Sparkles size={22} aria-hidden="true" />
      Cualquiera
    </span>
  );
