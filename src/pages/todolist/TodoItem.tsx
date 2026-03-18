import { useState } from 'react';


interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
  onUpdate: (id: number, text: string) => void;
}
interface Todo {
  id: number;
  text: string;
}

const TodoItem = ({ todo, onDelete, onUpdate }: Props) => {
  const [isEdit, setIsEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    if (!text.trim()) return;
    onUpdate(todo.id, text);
    setIsEdit(false);
  };

  return (
    <div style={{ marginTop: 8 }}>
      {isEdit ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={saveEdit}>Lưu</button>
          <button onClick={() => setIsEdit(false)}>Hủy</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setIsEdit(true)}>✏️</button>
          <button onClick={() => onDelete(todo.id)}>❌</button>
        </>
      )}
    </div>
  );
};

export default TodoItem;
