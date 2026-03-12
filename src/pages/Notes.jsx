import { useState, useEffect, useRef } from 'react'
import { Plus, Trash2, Clock, FileText, Search } from 'lucide-react'
import { format } from 'date-fns'

function load() {
  try { return JSON.parse(localStorage.getItem('dashboard_notes')) || [] } catch { return [] }
}

function save(notes) {
  localStorage.setItem('dashboard_notes', JSON.stringify(notes))
}

const COLORS = [
  { id: 'default', bg: '#1c2128', border: '#30363d' },
  { id: 'blue',    bg: '#0d1f38', border: '#1f4068' },
  { id: 'green',   bg: '#0d2615', border: '#1a4731' },
  { id: 'purple',  bg: '#1a1030', border: '#3d2172' },
  { id: 'orange',  bg: '#2a1a0d', border: '#5c3a12' },
  { id: 'red',     bg: '#2a0d0d', border: '#5c1a1a' },
]

export default function Notes() {
  const [notes, setNotes] = useState(load)
  const [activeId, setActiveId] = useState(null)
  const [search, setSearch] = useState('')
  const textRef = useRef(null)

  const activeNote = notes.find(n => n.id === activeId)

  useEffect(() => { save(notes) }, [notes])

  useEffect(() => {
    if (activeId && textRef.current) textRef.current.focus()
  }, [activeId])

  const createNote = () => {
    const note = {
      id: Date.now(),
      title: 'Untitled Note',
      content: '',
      color: 'default',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setNotes(n => [note, ...n])
    setActiveId(note.id)
  }

  const updateNote = (id, changes) => {
    setNotes(n => n.map(x => x.id === id ? { ...x, ...changes, updatedAt: new Date().toISOString() } : x))
  }

  const deleteNote = (id) => {
    setNotes(n => n.filter(x => x.id !== id))
    if (activeId === id) setActiveId(null)
  }

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  )

  const colorOf = (id) => COLORS.find(c => c.id === id) || COLORS[0]

  const wordCount = (text) => text.trim() ? text.trim().split(/\s+/).length : 0

  return (
    <div className="flex h-full min-h-0" style={{ height: 'calc(100vh - 2rem)' }}>
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 border-r border-border-subtle flex flex-col bg-bg-secondary/30">
        <div className="p-4 border-b border-border-subtle">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-sm font-semibold text-text-primary flex-1">Notes</h2>
            <button
              onClick={createNote}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-accent-cyan text-bg-primary hover:opacity-90 transition-all cursor-pointer border-0"
              title="New note"
            >
              <Plus size={13} />
            </button>
          </div>
          <div className="relative">
            <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full bg-bg-secondary border border-border-subtle rounded-lg pl-7 pr-3 py-1.5 text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 && (
            <p className="text-text-muted text-xs text-center py-6">
              {search ? 'No matches' : 'No notes yet'}
            </p>
          )}
          {filtered.map(note => {
            const col = colorOf(note.color)
            return (
              <button
                key={note.id}
                onClick={() => setActiveId(note.id)}
                className="w-full text-left p-3 rounded-lg transition-all cursor-pointer border text-sm"
                style={{
                  backgroundColor: activeId === note.id ? col.bg : 'transparent',
                  borderColor: activeId === note.id ? col.border : 'transparent',
                }}
                onMouseEnter={e => {
                  if (activeId !== note.id) e.currentTarget.style.backgroundColor = '#1c2128'
                }}
                onMouseLeave={e => {
                  if (activeId !== note.id) e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                <div className="font-medium text-text-primary truncate text-xs">{note.title || 'Untitled'}</div>
                <div className="text-text-muted text-xs mt-0.5 truncate">
                  {note.content ? note.content.slice(0, 60) + (note.content.length > 60 ? '…' : '') : 'Empty note'}
                </div>
                <div className="text-text-muted text-xs mt-1 flex items-center gap-1">
                  <Clock size={9} />
                  {format(new Date(note.updatedAt), 'MMM d')}
                </div>
              </button>
            )
          })}
        </div>

        <div className="p-3 border-t border-border-subtle">
          <p className="text-xs text-text-muted">{notes.length} note{notes.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col min-w-0">
        {!activeNote ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
            <FileText size={32} className="text-text-muted" />
            <p className="text-text-secondary text-sm">Select a note or create a new one</p>
            <button onClick={createNote} className="btn-primary text-sm">
              <Plus size={13} className="inline mr-1" />
              New Note
            </button>
          </div>
        ) : (
          <>
            {/* Note toolbar */}
            <div className="flex items-center gap-3 px-6 py-3 border-b border-border-subtle flex-shrink-0">
              {/* Color picker */}
              <div className="flex gap-1.5">
                {COLORS.map(col => (
                  <button
                    key={col.id}
                    onClick={() => updateNote(activeNote.id, { color: col.id })}
                    className="w-4 h-4 rounded-full border-2 cursor-pointer transition-transform hover:scale-110"
                    style={{
                      backgroundColor: col.border,
                      borderColor: activeNote.color === col.id ? '#58a6ff' : 'transparent',
                    }}
                    title={col.id}
                  />
                ))}
              </div>

              <div className="ml-auto flex items-center gap-3">
                <span className="text-xs text-text-muted">
                  {wordCount(activeNote.content)} words
                </span>
                <span className="text-xs text-text-muted">
                  Updated {format(new Date(activeNote.updatedAt), 'MMM d, h:mm a')}
                </span>
                <button
                  onClick={() => deleteNote(activeNote.id)}
                  className="text-text-muted hover:text-accent-red transition-colors cursor-pointer border-0 bg-transparent p-0"
                  title="Delete note"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>

            {/* Title */}
            <input
              type="text"
              value={activeNote.title}
              onChange={e => updateNote(activeNote.id, { title: e.target.value })}
              placeholder="Note title..."
              className="px-6 pt-5 pb-2 text-xl font-semibold text-text-primary bg-transparent border-0 outline-none placeholder-text-muted w-full"
            />

            {/* Content */}
            <textarea
              ref={textRef}
              value={activeNote.content}
              onChange={e => updateNote(activeNote.id, { content: e.target.value })}
              placeholder="Start writing... (markdown formatting works visually)"
              className="flex-1 px-6 py-2 text-sm text-text-primary bg-transparent border-0 outline-none resize-none placeholder-text-muted font-mono leading-relaxed"
            />
          </>
        )}
      </div>
    </div>
  )
}
