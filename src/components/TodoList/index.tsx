import { FormEvent, useState } from "react";
import {
  listAdd,
  listToggleComplete,
  listRemove,
} from "../../store/slice/todoListSlice";
import "./styles.scss";
import { RootState, useAppDispatch, useAppSelector } from "../../store/store";

const TodoList = () => {
  const dispatch = useAppDispatch();
  const [list, setList] = useState<string>("");

  const data = useAppSelector((state: RootState) => state.todoList);
  const { todoList, repeat } = data;
  const doneCount = todoList.filter(({ complete }) => complete).length;

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    if (!list.trim()) return;
    dispatch(listAdd({ name: list.trim(), complete: false }));
    setList("");
  };

  return (
    <div className='todoList'>
      <form className='todoList__form' onSubmit={submitHandler}>
        <input
          id='inputList'
          type='text'
          aria-label='New task'
          value={list}
          onChange={(e) => setList(e.target.value)}
          placeholder='Enter list'
        />
        <button type='submit'>Add</button>
      </form>
      {repeat && (
        <p className='todoList__error' role='alert'>
          This note is already added
        </p>
      )}
      {todoList.length > 0 ? (
        <>
          <ul className='todoList__items'>
            {todoList.map(({ name, complete }) => (
              <li key={name}>
                <label>
                  <input
                    type='checkbox'
                    checked={complete}
                    onChange={() => dispatch(listToggleComplete(name))}
                  />
                  <span>{name}</span>
                </label>
                <button
                  aria-label={`Delete ${name}`}
                  onClick={() => dispatch(listRemove(name))}
                >
                  <i className='fas fa-trash'></i>
                </button>
              </li>
            ))}
          </ul>
          <p className='todoList__count'>
            {doneCount} of {todoList.length} done
          </p>
        </>
      ) : (
        <p className='todoList__count'>Nothing to do yet</p>
      )}
    </div>
  );
};

export default TodoList;
