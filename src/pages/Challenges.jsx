import { useState, useEffect } from 'react'
import { CheckCircle2, Circle, Trophy, Flame, RefreshCw, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

// Curated coding challenges & study topics organized by category
const CHALLENGE_SETS = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    icon: '🧩',
    color: '#f0883e',
    topics: [
      { id: 'arrays', name: 'Arrays & Hashing', lc: 'https://leetcode.com/tag/array/', problems: ['Two Sum', 'Contains Duplicate', 'Group Anagrams', 'Top K Frequent Elements', 'Product of Array Except Self'] },
      { id: 'twoptr', name: 'Two Pointers', lc: 'https://leetcode.com/tag/two-pointers/', problems: ['Valid Palindrome', 'Two Sum II', 'Container With Most Water', '3Sum'] },
      { id: 'sliding', name: 'Sliding Window', lc: 'https://leetcode.com/tag/sliding-window/', problems: ['Best Time to Buy & Sell Stock', 'Longest Substring Without Repeating Characters', 'Minimum Window Substring'] },
      { id: 'stack', name: 'Stack', lc: 'https://leetcode.com/tag/stack/', problems: ['Valid Parentheses', 'Min Stack', 'Daily Temperatures', 'Largest Rectangle in Histogram'] },
      { id: 'bsearch', name: 'Binary Search', lc: 'https://leetcode.com/tag/binary-search/', problems: ['Binary Search', 'Search a 2D Matrix', 'Find Minimum in Rotated Array', 'Median of Two Sorted Arrays'] },
      { id: 'linked', name: 'Linked Lists', lc: 'https://leetcode.com/tag/linked-list/', problems: ['Reverse Linked List', 'Merge Two Sorted Lists', 'Linked List Cycle', 'LRU Cache'] },
      { id: 'tree', name: 'Trees', lc: 'https://leetcode.com/tag/tree/', problems: ['Invert Binary Tree', 'Max Depth of Binary Tree', 'Lowest Common Ancestor', 'Binary Tree Level Order Traversal'] },
      { id: 'dp', name: 'Dynamic Programming', lc: 'https://leetcode.com/tag/dynamic-programming/', problems: ['Climbing Stairs', 'House Robber', 'Coin Change', 'Longest Common Subsequence', 'Word Break'] },
      { id: 'graph', name: 'Graphs', lc: 'https://leetcode.com/tag/graph/', problems: ['Number of Islands', 'Clone Graph', 'Pacific Atlantic Water Flow', 'Course Schedule'] },
      { id: 'heap', name: 'Heap / Priority Queue', lc: 'https://leetcode.com/tag/heap-priority-queue/', problems: ['Kth Largest Element', 'Task Scheduler', 'Find Median from Data Stream'] },
    ]
  },
  {
    id: 'cs',
    title: 'CS Fundamentals',
    icon: '💻',
    color: '#58a6ff',
    topics: [
      { id: 'os', name: 'Operating Systems', lc: null, problems: ['Processes vs Threads', 'Deadlocks', 'Scheduling Algorithms', 'Virtual Memory', 'Page Replacement'] },
      { id: 'net', name: 'Networking', lc: null, problems: ['TCP vs UDP', 'HTTP vs HTTPS', 'DNS Resolution', 'REST vs GraphQL', 'WebSockets'] },
      { id: 'db', name: 'Databases', lc: null, problems: ['ACID Properties', 'Indexing', 'SQL Joins', 'NoSQL vs SQL', 'CAP Theorem'] },
      { id: 'sysdesign', name: 'System Design', lc: 'https://leetcode.com/discuss/interview-question/system-design/', problems: ['URL Shortener', 'Rate Limiter', 'News Feed', 'Distributed Cache', 'Message Queue'] },
    ]
  },
  {
    id: 'projects',
    title: 'Project Milestones',
    icon: '🚀',
    color: '#39d353',
    topics: [
      { id: 'p1', name: 'Portfolio Site', lc: null, problems: ['Design & layout', 'Mobile responsive', 'Projects section', 'Contact form', 'Deploy to Vercel'] },
      { id: 'p2', name: 'Full-Stack App', lc: null, problems: ['Auth (JWT/OAuth)', 'CRUD API', 'Database integration', 'Frontend React app', 'CI/CD pipeline'] },
      { id: 'p3', name: 'This Dashboard', lc: null, problems: ['GitHub API integration', 'LeetCode stats', 'Pomodoro timer', 'Notes page', 'Deploy'] },
    ]
  },
]

function loadProgress() {
  try { return JSON.parse(localStorage.getItem('dashboard_challenges')) || {} } catch { return {} }
}

function TopicCard({ topic, catColor, progress, onToggle }) {
  const [open, setOpen] = useState(false)
  const done = topic.problems.filter(p => progress[`${topic.id}::${p}`]).length
  const pct = Math.round((done / topic.problems.length) * 100)

  return (
    <div className="border border-border-subtle rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-bg-hover transition-colors text-left cursor-pointer border-0 bg-transparent"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">{topic.name}</span>
            {topic.lc && (
              <a
                href={topic.lc}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="text-text-muted hover:text-accent-cyan transition-colors"
              >
                <ExternalLink size={10} />
              </a>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex-1 h-1 bg-bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, backgroundColor: catColor }}
              />
            </div>
            <span className="text-xs text-text-muted font-mono flex-shrink-0">{done}/{topic.problems.length}</span>
          </div>
        </div>
        {open ? <ChevronUp size={14} className="text-text-muted flex-shrink-0" /> : <ChevronDown size={14} className="text-text-muted flex-shrink-0" />}
      </button>

      {open && (
        <div className="border-t border-border-subtle bg-bg-secondary/30 px-4 py-3 space-y-1">
          {topic.problems.map(prob => {
            const key = `${topic.id}::${prob}`
            const checked = !!progress[key]
            return (
              <button
                key={prob}
                onClick={() => onToggle(key)}
                className="w-full flex items-center gap-2.5 py-1.5 text-left hover:bg-bg-hover rounded-lg px-2 -mx-2 transition-colors cursor-pointer border-0 bg-transparent group"
              >
                {checked
                  ? <CheckCircle2 size={14} style={{ color: catColor, flexShrink: 0 }} />
                  : <Circle size={14} className="text-text-muted flex-shrink-0 group-hover:text-text-secondary transition-colors" />
                }
                <span className={`text-sm ${checked ? 'line-through text-text-muted' : 'text-text-primary'}`}>
                  {prob}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function Challenges() {
  const [progress, setProgress] = useState(loadProgress)
  const [activeSet, setActiveSet] = useState('dsa')

  useEffect(() => {
    localStorage.setItem('dashboard_challenges', JSON.stringify(progress))
  }, [progress])

  const toggle = (key) => {
    setProgress(p => ({ ...p, [key]: !p[key] }))
  }

  const currentSet = CHALLENGE_SETS.find(s => s.id === activeSet)

  // Overall stats
  const allProblems = CHALLENGE_SETS.flatMap(s => s.topics.flatMap(t => t.problems.map(p => `${t.id}::${p}`)))
  const totalDone = allProblems.filter(k => progress[k]).length
  const streak = totalDone > 0 ? Math.min(totalDone, 30) : 0 // simplified

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Study Tracker</h2>
          <p className="text-text-secondary text-sm">Track your DSA, CS fundamentals, and project progress</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Flame size={16} style={{ color: '#f0883e' }} />
          <span className="font-mono text-text-primary font-semibold">{totalDone}</span>
          <span className="text-text-muted">completed</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {CHALLENGE_SETS.map(set => {
          const total = set.topics.reduce((s, t) => s + t.problems.length, 0)
          const done = set.topics.reduce((s, t) =>
            s + t.problems.filter(p => progress[`${t.id}::${p}`]).length, 0)
          const pct = total > 0 ? Math.round((done / total) * 100) : 0
          return (
            <button
              key={set.id}
              onClick={() => setActiveSet(set.id)}
              className="card text-left cursor-pointer hover:border-border-subtle transition-all border-0"
              style={activeSet === set.id ? { borderColor: set.color + '55', boxShadow: `0 0 0 1px ${set.color}33` } : {}}
            >
              <div className="flex items-center gap-2 mb-2">
                <span>{set.icon}</span>
                <span className="text-xs font-medium text-text-primary truncate">{set.title}</span>
              </div>
              <div className="font-mono text-xl font-semibold" style={{ color: set.color }}>
                {pct}<span className="text-sm">%</span>
              </div>
              <div className="text-xs text-text-muted mt-0.5">{done}/{total} done</div>
              <div className="progress-bar mt-2">
                <div className="progress-fill" style={{ width: `${pct}%`, backgroundColor: set.color }} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Topic list */}
      {currentSet && (
        <div>
          <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
            <span>{currentSet.icon}</span>
            {currentSet.title}
          </h3>
          <div className="space-y-2">
            {currentSet.topics.map(topic => (
              <TopicCard
                key={topic.id}
                topic={topic}
                catColor={currentSet.color}
                progress={progress}
                onToggle={toggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
