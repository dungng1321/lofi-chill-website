import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from '@/store/store';
import TodoList from './TodoList';
import { expect, test } from 'vitest';

const add = (name: string) => {
  fireEvent.change(screen.getByRole('textbox', { name: 'New task' }), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
};

test('tasks can be added, completed and deleted', () => {
  render(
    <Provider store={createStore()}>
      <TodoList />
    </Provider>
  );
  add('  ');
  expect(screen.getByText('Nothing to do yet')).toBeInTheDocument();
  add('Read');
  add('Write');
  fireEvent.click(screen.getByRole('checkbox', { name: 'Read' }));
  expect(screen.getByText('1 of 2 done')).toBeInTheDocument();

  add('Read ');
  expect(screen.getByRole('alert')).toHaveTextContent('already added');

  fireEvent.click(screen.getByRole('button', { name: 'Delete Read' }));
  expect(screen.getByText('0 of 1 done')).toBeInTheDocument();
});
