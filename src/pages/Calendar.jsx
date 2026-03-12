import { useState, useEffect } from 'react'
import {
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addDays, addMonths, subMonths, isSameMonth, isSameDay, isToday,
  parseISO, isBefore, isAfter, startOfDay
} from 'date-fns'
import { ChevronLeft, ChevronRight, Plus, X, Clock, Calendar as CalIcon, Trash2 } from 'lucide-react'

const EVENT_COLORS = [
  { id: 'blue',   hex: '#58a6ff', bg: '#0d1f38' },
  { id: 'green',  hex: '#39d353', bg: '#0d2615' },
  { id: 'purple', hex: '#bc8cff', bg: '#1a1030' },
  { id: 'orange', hex: '#f0883e', bg: '#2a1a0d' },
  { id: 'red',    hex: '#f85149', bg: '#2a0d0d' },
  { id: 'yellow', hex: '#e3b341', bg: '#2a2008' },
]

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function loadEvents() {
  try { return JSON.parse(localStorage.getItem('dashboard_calendar')) || [] } catch { return [] }
}

function saveEvents(events) {
  localStorage.setItem('dashboard_calendar', JSON.stringify(events))
}

function colorOf(id) {
  return EVENT_COLORS.find(c => c.id === id) || EVENT_COLORS[0]
}

function dateKey(date) {
  return format(date, 'yyyy-MM-dd')
}

export default function Calendar() {
  const [current, setCurrent] = useState(new Date())       // month being viewed
  const [selected, setSelected] = useState(new Date())     // day clicked
  const [events, setEvents] = useState(loadEvents)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', time: '', color: 'blue', allDay: true })

  useEffect(() => { saveEvents(events) }, [events])

  // Build calendar grid: 6 weeks always
  const monthStart = startOfMonth(current)
  const monthEnd   = endOfMonth(current)
  const gridStart  = startOfWeek(monthStart)
  const gridEnd    = endOfWeek(monthEnd)

  const weeks = []
  let day = gridStart
  while (day <= gridEnd) {
    const week = []
    for (let i = 0; i < 7; i++) {
      week.push(day)
      day = addDays(day, 1)
    }
    weeks.push(week)
  }

  const eventsForDay = (d) => events.filter(e => e.date === dateKey(d))
  const selectedEvents = eventsForDay(selected).sort((a, b) => {
    if (a.allDay && !b.allDay) return -1
    if (!a.allDay && b.allDay) return 1
    return (a.time || '').localeCompare(b.time || '')
  })

  // Upcoming events (today + future, next 10)
  const todayKey = dateKey(new Date())
  const upcoming = events
    .filter(e => e.date >= todayKey)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''))
    .slice(0, 8)

  const addEvent = () => {
    if (!form.title.trim()) return
    const event = {
      id: Date.now(),
      date: dateKey(selected),
      title: form.title.trim(),
      time: form.allDay ? '' : form.time,
      color: form.color,
      allDay: form.allDay,
    }
    setEvents(ev => [...ev, event])
    setForm({ title: '', time: '', color: 'blue', allDay: true })
    setShowForm(false)
  }

  const deleteEvent = (id) => setEvents(ev => ev.filter(e => e.id !== id))

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Calendar</h2>
          <p className="text-text-secondary text-sm">{format(current, 'MMMM yyyy')}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => { setCurrent(new Date()); setSelected(new Date()) }}
            className="btn-ghost text-xs px-3 py-1.5"
          >
            Today
          </button>
          <button
            onClick={() => setCurrent(m => subMonths(m, 1))}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => setCurrent(m => addMonths(m, 1))}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">

        {/* Calendar grid */}
        <div className="lg:col-span-2 card p-0 overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-border-subtle">
            {DAYS.map(d => (
              <div key={d} className="py-2.5 text-center text-xs font-semibold text-text-muted uppercase tracking-wider">
                {d}
              </div>
            ))}
          </div>

          {/* Weeks */}
          <div>
            {weeks.map((week, wi) => (
              <div key={wi} className={`grid grid-cols-7 ${wi < weeks.length - 1 ? 'border-b border-border-subtle' : ''}`}>
                {week.map((d, di) => {
                  const dayEvents = eventsForDay(d)
                  const inMonth   = isSameMonth(d, current)
                  const isSelected = isSameDay(d, selected)
                  const today     = isToday(d)
                  const isWeekend = di === 0 || di === 6

                  return (
                    <button
                      key={di}
                      onClick={() => { setSelected(d); setShowForm(false) }}
                      className={`
                        relative min-h-[72px] p-1.5 text-left flex flex-col transition-colors cursor-pointer border-0
                        ${di < 6 ? 'border-r border-border-subtle' : ''}
                        ${isSelected ? 'bg-accent-cyan/8' : 'hover:bg-bg-hover'}
                        ${!inMonth ? 'opacity-30' : ''}
                      `}
                    >
                      {/* Day number */}
                      <div className="flex justify-end mb-1">
                        <span
                          className={`
                            w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium
                            ${today ? 'bg-accent-cyan text-bg-primary font-bold' : isSelected ? 'bg-bg-hover text-text-primary' : isWeekend ? 'text-text-muted' : 'text-text-secondary'}
                          `}
                        >
                          {format(d, 'd')}
                        </span>
                      </div>

                      {/* Event pills — show up to 2, then "+N more" */}
                      <div className="flex flex-col gap-0.5 flex-1">
                        {dayEvents.slice(0, 2).map(ev => {
                          const col = colorOf(ev.color)
                          return (
                            <div
                              key={ev.id}
                              className="text-xs px-1.5 py-0.5 rounded truncate leading-tight"
                              style={{ backgroundColor: col.bg, color: col.hex, borderLeft: `2px solid ${col.hex}` }}
                            >
                              {ev.allDay ? '' : (ev.time ? ev.time + ' ' : '')}{ev.title}
                            </div>
                          )
                        })}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-text-muted px-1">+{dayEvents.length - 2} more</div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-3">

          {/* Selected day panel */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-semibold text-text-primary text-sm">
                  {format(selected, 'EEEE')}
                </div>
                <div className="text-text-muted text-xs">
                  {format(selected, 'MMMM d, yyyy')}
                  {isToday(selected) && (
                    <span className="ml-1.5 badge" style={{ backgroundColor: '#58a6ff22', color: '#58a6ff' }}>
                      Today
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowForm(s => !s)}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-accent-cyan text-bg-primary hover:opacity-90 transition-all cursor-pointer border-0"
                title="Add event"
              >
                <Plus size={13} />
              </button>
            </div>

            {/* Add event form */}
            {showForm && (
              <div className="mb-3 p-3 bg-bg-secondary rounded-lg space-y-2.5 animate-slide-up">
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && addEvent()}
                  placeholder="Event title..."
                  autoFocus
                  className="w-full bg-bg-card border border-border-subtle rounded-lg px-3 py-1.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                />

                {/* All day toggle */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setForm(f => ({ ...f, allDay: !f.allDay }))}
                    className={`relative w-8 h-4 rounded-full transition-colors cursor-pointer border-0 flex-shrink-0 ${form.allDay ? 'bg-accent-cyan' : 'bg-bg-hover'}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${form.allDay ? 'translate-x-4' : 'translate-x-0.5'}`} />
                  </button>
                  <span className="text-xs text-text-secondary">All day</span>
                </div>

                {!form.allDay && (
                  <input
                    type="time"
                    value={form.time}
                    onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                    className="w-full bg-bg-card border border-border-subtle rounded-lg px-3 py-1.5 text-sm text-text-primary focus:outline-none focus:border-accent-cyan transition-colors"
                  />
                )}

                {/* Color picker */}
                <div className="flex gap-1.5">
                  {EVENT_COLORS.map(col => (
                    <button
                      key={col.id}
                      onClick={() => setForm(f => ({ ...f, color: col.id }))}
                      className="w-5 h-5 rounded-full cursor-pointer border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: col.hex,
                        borderColor: form.color === col.id ? '#e6edf3' : 'transparent',
                      }}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button onClick={addEvent} disabled={!form.title.trim()} className="btn-primary flex-1 text-xs py-1.5 disabled:opacity-40">
                    Add Event
                  </button>
                  <button onClick={() => setShowForm(false)} className="btn-ghost px-3 text-xs py-1.5">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Events for selected day */}
            {selectedEvents.length === 0 ? (
              <p className="text-text-muted text-xs text-center py-3">
                No events — click <strong className="text-text-secondary">+</strong> to add one
              </p>
            ) : (
              <div className="space-y-1.5">
                {selectedEvents.map(ev => {
                  const col = colorOf(ev.color)
                  return (
                    <div
                      key={ev.id}
                      className="flex items-center gap-2.5 p-2 rounded-lg group"
                      style={{ backgroundColor: col.bg }}
                    >
                      <div className="w-1 h-full min-h-[1.5rem] rounded-full flex-shrink-0" style={{ backgroundColor: col.hex }} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-text-primary truncate">{ev.title}</div>
                        {!ev.allDay && ev.time && (
                          <div className="text-xs flex items-center gap-1" style={{ color: col.hex }}>
                            <Clock size={9} />{ev.time}
                          </div>
                        )}
                        {ev.allDay && (
                          <div className="text-xs text-text-muted">All day</div>
                        )}
                      </div>
                      <button
                        onClick={() => deleteEvent(ev.id)}
                        className="opacity-0 group-hover:opacity-100 text-text-muted hover:text-accent-red transition-all cursor-pointer border-0 bg-transparent p-0"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Upcoming events */}
          <div className="card">
            <div className="card-title">
              <CalIcon size={12} />
              Upcoming
            </div>
            {upcoming.length === 0 ? (
              <p className="text-text-muted text-xs">No upcoming events</p>
            ) : (
              <div className="space-y-2">
                {upcoming.map(ev => {
                  const col = colorOf(ev.color)
                  const evDate = parseISO(ev.date)
                  const todayCheck = isToday(evDate)
                  return (
                    <button
                      key={ev.id}
                      onClick={() => { setSelected(evDate); setCurrent(evDate) }}
                      className="w-full flex items-center gap-2.5 text-left hover:bg-bg-hover rounded-lg p-1.5 -mx-1.5 transition-colors cursor-pointer border-0 bg-transparent group"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex flex-col items-center justify-center flex-shrink-0 text-xs font-bold leading-none"
                        style={{ backgroundColor: col.bg, color: col.hex }}
                      >
                        <span style={{ fontSize: '9px', opacity: 0.7 }}>{format(evDate, 'MMM').toUpperCase()}</span>
                        <span>{format(evDate, 'd')}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-text-primary truncate">{ev.title}</div>
                        <div className="text-xs text-text-muted">
                          {todayCheck ? 'Today' : format(evDate, 'EEE, MMM d')}
                          {!ev.allDay && ev.time ? ` · ${ev.time}` : ''}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
