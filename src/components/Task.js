import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    if (isEditing && newDesc.trim()) {
      dispatch(editTask(task.id, newDesc));
    }
    setIsEditing(!isEditing);
  };

  return (
    <li style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
      {isEditing ? (
        <input
          value={newDesc}
          onChange={e => setNewDesc(e.target.value)}
        />
      ) : (
        <span>{task.description}</span>
      )}
      <button onClick={() => dispatch(toggleTask(task.id))}>
        {task.isDone ? 'Undo' : 'Done'}
      </button>
      <button onClick={handleEdit}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
    </li>
  );
};

export default Task;
