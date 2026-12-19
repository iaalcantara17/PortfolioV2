import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { useScrollLock } from '../hooks/useScrollLock'
import { trapFocus } from '../utils/focusTrap'
import { inertOutside } from '../utils/inertOutside'

// LinkdUp's case study, verbatim as approved. The diagram goes between the voting
// paragraph (the last of the first four) and the rest.
const beforeDiagram = [
  'LinkdUp helps a group pick a place and a time to meet. Everyone swipes on nearby spots, and the app settles on one the whole group agrees on. Five of us built it for our NJIT capstone and took 2nd place.',
  'We had our own reason to build it. We were all about to graduate and move to different states for work, and we knew planning a hangout from that far apart would be a mess. LinkdUp was going to fix our problem too.',
  "Luis Duarte was our project manager. He ran planning, kept the Jira board and gave our TA weekly updates. From January to March we scoped features, researched similar apps and built a full Figma mockup together. Each of us had an assigned role. Yash Amin covered UX and business logic, Nekhi Glover covered integration and testing, and Joshua Hernandez covered frontend QA. We all presented in our midterm video and tested before the showcase. I was the backend engineer. The repo history sits under my GitHub account, so it can look like a solo project. It wasn't.",
  "The voting rule taught me the most. The ticket wasn't clear, so I built a simple majority vote. Luis caught it and told me what he actually wanted. Everyone votes on the same card, and the deck waits until all of us have voted. I rebuilt it. Now the server is the only thing that moves the deck, and phones just listen for the change through Supabase Realtime. If anyone says no to the top pick, the app offers the next best one, then loads more places.",
]
const afterDiagram = [
  "Fairness mattered because we'd soon live far apart. The server finds a true midpoint on the globe and searches around it. For privacy, each person's location gets nudged by a small hidden amount first, and people can type in a different spot if they'd rather.",
  'After graduation I tightened security. Early database rules were too open, so I closed them and limited reads to party members. I moved Google photo links behind our server so the Maps key never reaches a browser. One fix broke production. It read a database column that was never added to the live database, so nobody could sign in. I added the missing migration and a test that checks every column the server uses really exists.',
  "Railway's free credit ran out, and our database, Google Cloud and Vercel projects sat on school accounts that were about to be deleted. I rebuilt them under my own accounts and moved the server to Render.",
  "Next time I'd confirm the voting rule in plain words before building, and I'd check the live database against the code before every release.",
]
const steps = [
  { label: 'Everyone swipes the same card' },
  { label: 'The deck moves when every member has voted', caption: 'The server decides. Phones just listen.' },
  { label: 'The top pick goes to the group' },
  { label: 'Everyone accepts and it becomes a Link' },
]

const paragraph = (text) => <p key={text} className="case-study-para">{text}</p>

// The voting flow as an ordered list (four steps, arrows between them) with the
// "anyone says no" loop in a bar under step 3. The numbers and arrows are drawn for
// sighted readers only: the list already gives screen readers the order.
function VotingDiagram() {
  return (
    <div className="case-study-diagram">
      <ol className="case-study-steps" aria-label="How group voting works">
        {steps.map((step, i) => (
          <li key={step.label} className="case-study-step">
            <div className="case-study-step-card">
              <span className="case-study-step-num" aria-hidden="true">{i + 1}</span>
              <span>{step.label}</span>
              {i < steps.length - 1 && (
                <svg className="case-study-arrow" viewBox="0 0 16 10" aria-hidden="true">
                  <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
              )}
            </div>
            {step.caption && <p className="case-study-caption">{step.caption}</p>}
          </li>
        ))}
      </ol>
      <p className="case-study-loop">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M13 8a5 5 0 1 1-1.5-3.5M13 2v3h-3" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        Anyone says no. The next best pick goes up, then more places load.
      </p>
    </div>
  )
}

// A reading panel, modeled on the Lightbox: focus moves to Close on open and back to
// the opener (the Case study button) on close, Tab stays inside, the page behind is
// inert and doesn't scroll, and Escape or a click on the backdrop closes it.
// data-lenis-prevent lets the wheel scroll the panel: a stopped Lenis cancels every
// wheel event outside elements that carry it (useScrollLock honors it for keys too).
export default function CaseStudyDialog({ open, onClose }) {
  const headingId = useId()
  const overlayRef = useRef(null)
  const closeRef = useRef(null)
  const openerRef = useRef(null)
  // On the page while open and through the closing fade, which ends in onAnimationEnd.
  // Under reduced motion there's no fade (index.css), so it goes at once.
  const [shown, setShown] = useState(open)
  if (open && !shown) setShown(true)
  if (!open && shown && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setShown(false)
  useScrollLock(open)

  useLayoutEffect(() => {
    if (!open) return
    openerRef.current = document.activeElement
    closeRef.current?.focus()
    return inertOutside(overlayRef.current)
  }, [open])

  // After React's commit, as in the Lightbox, or React would refocus the dialog
  useEffect(() => {
    if (!open) return
    return () => openerRef.current?.focus({ preventScroll: true })
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      trapFocus(e, overlayRef.current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!shown) return null
  return (
    <div
      ref={overlayRef}
      className={`case-study${open ? '' : ' is-closing'}`}
      data-lenis-prevent
      onClick={onClose}
      onAnimationEnd={(e) => { if (!open && e.target === e.currentTarget) setShown(false) }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="case-study-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-study-top">
          <span className="eyebrow">Case study</span>
          <button ref={closeRef} type="button" className="case-study-close hit-area" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <h2 id={headingId} className="case-study-title">LinkdUp</h2>
        {beforeDiagram.map(paragraph)}
        <VotingDiagram />
        {afterDiagram.map(paragraph)}
      </div>
    </div>
  )
}
