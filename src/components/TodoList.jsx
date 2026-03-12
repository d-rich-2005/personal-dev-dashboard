import { useState, useEffect } from 'react'
import { Plus, X, CheckCircle2, Circle } from 'lucide-react'

function load() {
  try { return JSON.parse(localStorage.getItem('dashboard_todos')) || [] } catch { return [] }
}

export default function TodoList() {
  const [todos, setTodos] = useState(load)
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('dashboard_todos', JSON.stringify(todos))
  }, [todos])

  const add = () => {
    const text = input.trim()
    if (!text) return
    setTodos(t => [{ id: Date.now(), text, done: false }, ...t])
    setInput('')
  }

  const toggle = (id) => setTodos(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x))
  const remove = (id) => setTodos(t => t.filter(x => x.id !== id))

  const done = todos.filter(t => t.done).length

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span>✅</span>
        Quick Todos
        {todos.length > 0 && (
          <span className="ml-auto text-text-muted font-mono">{done}/{todos.length}</span>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Add a task..."
          className="flex-1 bg-bg-secondary border border-border-subtle rounded-lg px-3 py-1.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
        />
        <button
          onClick={add}
          disabled={!input.trim()}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent-cyan text-bg-primary hover:opacity-90 disabled:opacity-30 transition-all cursor-pointer border-0 flex-shrink-0"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto space-y-1 min-h-0">
        {todos.length === 0 && (
          <p className="text-text-muted text-xs text-center py-4">No tasks yet</p>
        )}
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-start gap-2 group p-2 rounded-lg hover:bg-bg-hover transition-colors"
          >
            <button
              onClick={() => toggle(todo.id)}
              className="flex-shrink-0 mt-0.5 text-text-muted hover:text-accent-teal transition-colors cursor-pointer border-0 bg-transparent p-0"
            >
              {todo.done
                ? <CheckCircle2 size={14} style={{ color: '#39d353' }} />
                : <Circle size={14} />
              }
            </button>
            <span className={`flex-1 text-sm leading-snug ${todo.done ? 'line-through text-text-muted' : 'text-text-primary'}`}>
              {todo.text}
            </span>
            <button
              onClick={() => remove(todo.id)}
              className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-text-muted hover:text-accent-red transition-all cursor-pointer border-0 bg-transparent p-0"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>

      {/* Clear done */}
      {done > 0 && (
        <button
          onClick={() => setTodos(t => t.filter(x => !x.done))}
          className="mt-2 text-xs text-text-muted hover:text-accent-red transition-colors cursor-pointer border-0 bg-transparent text-left"
        >
          Clear {done} completed
        </button>
      )}
    </div>
  )
}
