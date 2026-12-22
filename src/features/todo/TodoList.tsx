import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FormEvent, useState } from 'react';
import Tip from '@/components/Tip';
import { addTodo, removeTodo, toggleTodo } from './todoSlice';
import styles from './TodoList.module.scss';
import { useAppDispatch, useAppSelector } from '@/store/store';

const TodoList = () => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');

  const { todos, isDuplicate } = useAppSelector((state) => state.todo);
  const doneCount = todos.filter(({ complete }) => complete).length;

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addTodo(name.trim()));
    setName('');
  };

  return (
    <>
      <form className={styles.form} onSubmit={submitHandler}>
        <input
          id='inputList'
          type='text'
          aria-label='New task'
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='Enter list'
        />
        <button type='submit'>Add</button>
      </form>
      {isDuplicate && (
        <p className={styles.error} role='alert'>
          This note is already added
        </p>
      )}
      {todos.length > 0 ? (
        <>
          <ul className={styles.items}>
            {todos.map(({ name, complete }) => (
              <li key={name}>
                <label>
                  <input
                    type='checkbox'
                    checked={complete}
                    onChange={() => dispatch(toggleTodo(name))}
                  />
                  <span>{name}</span>
                </label>
                <Tip text='Delete task' placement='left'>
                  <button
                    aria-label={`Delete ${name}`}
                    onClick={() => dispatch(removeTodo(name))}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </Tip>
              </li>
            ))}
          </ul>
          <p className={styles.count}>
            {doneCount} of {todos.length} done
          </p>
        </>
      ) : (
        <p className={styles.count}>Nothing to do yet</p>
      )}
    </>
  );
};

export default TodoList;
