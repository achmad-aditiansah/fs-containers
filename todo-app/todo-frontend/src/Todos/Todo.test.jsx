import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import Todo from './Todo'

test('renders todo text and status correctly', () => {
  const todo = {
    text: 'Test component inside Docker build',
    done: false
  }

  const deleteTodo = vi.fn()
  const completeTodo = vi.fn()

  render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

  expect(screen.getByText('Test component inside Docker build')).toBeDefined()
  expect(screen.getByText('This todo is not done')).toBeDefined()
})