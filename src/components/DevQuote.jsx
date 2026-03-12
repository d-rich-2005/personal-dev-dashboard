import { useState, useEffect } from 'react'
import { RefreshCw, Quote } from 'lucide-react'

const QUOTES = [
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { text: "In order to be irreplaceable, one must always be different.", author: "Coco Chanel" },
  { text: "Java is to JavaScript what car is to carpet.", author: "Chris Heilmann" },
  { text: "Knowledge is power.", author: "Francis Bacon" },
  { text: "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday's code.", author: "Dan Salomon" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Before software can be reusable it first has to be usable.", author: "Ralph Johnson" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "The best way to get a project done faster is to start sooner.", author: "Jim Highsmith" },
  { text: "Programming isn't about what you know; it's about what you can figure out.", author: "Chris Pine" },
  { text: "The most disastrous thing that you can ever learn is your first programming language.", author: "Alan Kay" },
  { text: "The function of good software is to make the complex appear to be simple.", author: "Grady Booch" },
  { text: "Measuring programming progress by lines of code is like measuring aircraft building progress by weight.", author: "Bill Gates" },
  { text: "There are only two kinds of languages: the ones people complain about and the ones nobody uses.", author: "Bjarne Stroustrup" },
  { text: "It's not a bug – it's an undocumented feature.", author: "Anonymous" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "Fix the cause, not the symptom.", author: "Steve Maguire" },
  { text: "Optimism is an occupational hazard of programming; feedback is the treatment.", author: "Kent Beck" },
  { text: "When to use iterative development? You should use iterative development only on projects that you want to succeed.", author: "Martin Fowler" },
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
  { text: "In programming the hard part isn't solving problems, but deciding what problems to solve.", author: "Paul Graham" },
  { text: "One of the best programming skills you can have is knowing when to walk away for a while.", author: "Oscar Godson" },
]

function getDayQuote() {
  const day = Math.floor(Date.now() / 86400000)
  return QUOTES[day % QUOTES.length]
}

export default function DevQuote() {
  const [quote, setQuote] = useState(getDayQuote)
  const [fade, setFade] = useState(true)

  const shuffle = () => {
    setFade(false)
    setTimeout(() => {
      const idx = Math.floor(Math.random() * QUOTES.length)
      setQuote(QUOTES[idx])
      setFade(true)
    }, 150)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <Quote size={12} />
        Dev Quote
        <button
          onClick={shuffle}
          className="ml-auto text-text-muted hover:text-text-secondary transition-colors cursor-pointer border-0 bg-transparent p-0"
          title="New quote"
        >
          <RefreshCw size={11} />
        </button>
      </div>

      <div
        className="flex-1 flex flex-col justify-center transition-opacity duration-150"
        style={{ opacity: fade ? 1 : 0 }}
      >
        <p className="text-text-primary text-sm leading-relaxed italic">
          "{quote.text}"
        </p>
        <p className="text-text-secondary text-xs mt-3 font-medium">
          — {quote.author}
        </p>
      </div>
    </div>
  )
}
