import { useState } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

const TodoInput = ({ onAdd }: Props) => {
  const [text, setText] = useState('');

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={() => {
          if (!text.trim()) return;
          onAdd(text);
          setText('');
        }}
      >
        Thêm
      </button>
    </div>
  );
};

export default TodoInput;
