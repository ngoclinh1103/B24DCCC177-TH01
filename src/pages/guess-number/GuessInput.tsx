import { useState } from 'react';

type Props = {
  onGuess: (value: number) => void;
  disabled: boolean;
};

const GuessInput: React.FC<Props> = ({ onGuess, disabled }) => {
  const [value, setValue] = useState('');

  return (
    <div>
      <input
        type="number"
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        disabled={disabled}
        onClick={() => {
          onGuess(Number(value));
          setValue('');
        }}
      >
        Đoán
      </button>
    </div>
  );
};

export default GuessInput;
