import { Todo } from './index';

interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
}

const TodoItem = ({ todo, onDelete }: Props) => {
  return (
    <div>
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>❌</button>
    </div>
  );
};

export default TodoItem;
