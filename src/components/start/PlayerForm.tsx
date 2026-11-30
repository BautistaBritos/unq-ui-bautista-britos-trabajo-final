import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, UserRound } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './PlayerForm.module.css';

interface PlayerFormProps {
  initialName: string;
  onSubmit: (name: string) => void;
}

const MAX_NAME_LENGTH = 20;

export const PlayerForm = ({ initialName, onSubmit }: PlayerFormProps) => {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (value: string) => {
    setName(value);
    setError('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName === '') {
      setError('Escribí tu nombre para guardar tu puntaje en el ranking.');
      inputRef.current?.focus();
      return;
    }
    onSubmit(trimmedName);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor="player-name" className={styles.label}>
        ¿Cómo te llamás?
      </label>
      <div className={styles.row}>
        <div className={styles.field}>
          <UserRound size={20} className={styles.icon} aria-hidden="true" />
          <input
            ref={inputRef}
            id="player-name"
            className={styles.input}
            value={name}
            onChange={(event) => handleChange(event.target.value)}
            placeholder="Tu nombre"
            maxLength={MAX_NAME_LENGTH}
            autoComplete="nickname"
            aria-invalid={error !== ''}
            aria-describedby={error ? 'player-name-error' : undefined}
          />
        </div>
        <Button type="submit" size="lg" endIcon={<ArrowRight size={24} />}>
          Jugar
        </Button>
      </div>
      {error && (
        <p id="player-name-error" className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
};
