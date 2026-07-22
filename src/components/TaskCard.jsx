
import Button from './button';  
function TaskCard({ text, completed, onToggle, onDelete }) {
 return (
    <div className="task-card">
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
      />

      <span>{text}</span>

      <Button
        label="Delete"
        variant="danger"
        onClick={onDelete}
      />
    </div>
  );
}

export default TaskCard;


