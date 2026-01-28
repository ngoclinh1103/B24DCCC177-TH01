import { useEffect, useState } from 'react';
import GuessInput from './GuessInput';
import Result from './Result';

const GuessNumber: React.FC = () => {
  const [target, setTarget] = useState<number>(0);
  const [guessCount, setGuessCount] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  useEffect(() => {
    const random = Math.floor(Math.random() * 100) + 1;
    setTarget(random);
  }, []);

  const handleGuess = (value: number) => {
    if (isGameOver) return;

    const count = guessCount + 1;
    setGuessCount(count);

    if (value < target) {
      setMessage('Bạn đoán quá thấp!');
    } else if (value > target) {
      setMessage('Bạn đoán quá cao!');
    } else {
      setMessage('🎉 Bạn đã đoán đúng!');
      setIsGameOver(true);
      return;
    }

    if (count >= 10) {
      setMessage(`❌ Hết lượt! Số đúng là ${target}`);
      setIsGameOver(true);
    }
  };

  return (
    <div>
      <h2>🎯 Guess Number (1 - 100)</h2>
      <p>Lượt đoán: {guessCount} / 10</p>

      <GuessInput onGuess={handleGuess} disabled={isGameOver} />
      <Result message={message} />
    </div>
  );
};

export default GuessNumber;
