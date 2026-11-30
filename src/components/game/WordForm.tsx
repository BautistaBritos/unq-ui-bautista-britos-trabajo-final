import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LoaderCircle, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './WordForm.module.css';

interface WordFormProps {
  nextLetter: string | null;
  isValidating: boolean;
  onSubmit: (word: string) => Promise<boolean>;
  onChange: () => void;
}

export const WordForm = ({ nextLetter, isValidating, onSubmit, onChange }: WordFormProps) => {
  const [word, setWord] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (value: string) => {
    setWord(value);
    onChange();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const accepted = await onSubmit(word);
    if (accepted) setWord('');
    inputRef.current?.focus();
  };

  const placeholder = nextLetter
    ? `Una palabra con ${nextLetter.toLocaleUpperCase('es')}...`
    : 'Escribí cualquier palabra...';

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        className={styles.input}
        value={word}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Palabra"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="send"
      />
      <Button
        type="submit"
        size="lg"
        className={styles.submit}
        disabled={isValidating || word.trim() === ''}
        endIcon={isValidating ? <LoaderCircle size={22} className={styles.spinner} /> : <Send size={20} />}
      >
        {isValidating ? 'Validando' : 'Enviar'}
      </Button>
    </form>
  );
};
