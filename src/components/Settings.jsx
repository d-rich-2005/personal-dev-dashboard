import { useState } from 'react'
import { X, Settings as SettingsIcon, Github, Code2, MapPin, Save } from 'lucide-react'

export default function Settings({ config, onSave, autoOpen = false, onClose }) {
  const [open, setOpen] = useState(autoOpen)
  const [form, setForm] = useState(config)

  const handleSave = () => {
    onSave(form)
    setOpen(false)
    onClose?.()
  }

  const handleClose = () => {
    setOpen(false)
    onClose?.()
  }

  const handleOpen = () => {
    setForm(config)
    setOpen(true)
  }

  return (
    <>
      {!autoOpen && (
        <button
          onClick={handleOpen}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
          title="Settings"
        >
          <SettingsIcon size={16} />
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
          />

          <div className="relative w-full max-w-md bg-bg-card border border-border-subtle rounded-2xl p-6 shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-text-primary font-semibold text-lg flex items-center gap-2">
                <SettingsIcon size={18} style={{ color: '#58a6ff' }} />
                Dashboard Settings
              </h2>
              <button
                onClick={handleClose}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
              >
                <X size={14} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-secondary mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Alex Johnson"
                  className="w-full bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-secondary mb-1.5">
                  Title / Role
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Software Engineer · CS Student"
                  className="w-full bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-secondary mb-1.5 flex items-center gap-1.5">
                  <Github size={11} /> GitHub Username
                </label>
                <input
                  type="text"
                  value={form.github}
                  onChange={e => setForm(f => ({ ...f, github: e.target.value }))}
                  placeholder="e.g. torvalds"
                  className="w-full bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-secondary mb-1.5 flex items-center gap-1.5">
                  <Code2 size={11} /> LeetCode Username
                </label>
                <input
                  type="text"
                  value={form.leetcode}
                  onChange={e => setForm(f => ({ ...f, leetcode: e.target.value }))}
                  placeholder="e.g. neal_wu"
                  className="w-full bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-secondary mb-1.5 flex items-center gap-1.5">
                  <MapPin size={11} /> City (weather)
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  placeholder="e.g. Pittsburgh"
                  className="w-full bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
                />
                <p className="text-xs text-text-muted mt-1">Free via Open-Meteo · no API key needed</p>
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full mt-6 py-2.5 rounded-lg bg-accent-cyan text-bg-primary font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all cursor-pointer border-0"
            >
              <Save size={14} />
              Save Settings
            </button>
          </div>
        </div>
      )}
    </>
  )
}
