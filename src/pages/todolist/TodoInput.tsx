import { useState } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

const TodoInput = ({ onAdd }: Props) => {
  const [text, setText] = useState('');

  const add = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập công việc..."
      />
      <button onClick={add}>Thêm</button>
    </div>
  );
};

export default TodoInput;
