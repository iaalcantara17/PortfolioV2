import { useEffect, useId, useRef, useState } from 'react'
import { gsap } from 'gsap'
import LazyLightbox from '../LazyLightbox'
import CaseStudyDialog from '../CaseStudyDialog'
import HoverPreview from '../HoverPreview'
import { photoByName } from '../../data/photos'
import { entranceStart, entranceEnd } from '../../utils/motion'
import { handleTilt, resetTilt } from '../../utils/tilt'
import { placeFollower, followPointer, hideFollower } from '../../utils/follower'

// A project link's address as printed after its label (data-print-url, print.css):
// "linkdup.app", without the https:// or a trailing slash. The ↗ on each link sits in
// its own span (.link-arrow) so print can leave it out, inside one span with the label:
// the links are inline-flex, and a label and arrow as two flex items would lose the
// space between them.
const printUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

// A project link with a note in a small bubble (.link-tip-bubble, styled like
// Montclair's "In progress" chip) that overlays its card:
// - Shows on mouse hover (by pointer type, like the Education floaters, so a tap
//   can't leave it stuck) and on keyboard focus (:focus-visible, in index.css).
// - Placed like the Education floaters (placeFollower): below and to the right of
//   the pointer in the card's coordinates, following it across the link. Always
//   below (alwaysBelow): the link sits at the card's bottom edge, where the
//   floaters' flip would put it above, over the tech pills. Keyboard focus has no
//   pointer, so it takes the same offset from the link's bottom-left corner.
// - Per WCAG 1.4.13, Escape hides it; it stays for as long as hover or focus does.
// - It's always the link's description (aria-describedby), so screen readers read
//   it with the link on any device. The description comes from a hidden copy in
//   sentence case; the bubble itself is aria-hidden, since its eyebrow style would
//   hand screen readers the text in capitals. Touch shows no bubble: a tap opens
//   the link.
// - Where it would still run off the right edge of the screen (narrow screens), it's
//   pulled back to 8px inside it.
function NoteLink({ link, style }) {
  const noteId = useId()
  const bubbleRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // point: the pointer event, or for keyboard focus the link's bottom-left corner
  const place = (point) => {
    const bubble = bubbleRef.current
    const card = bubble.offsetParent
    if (!card) return
    placeFollower(point, card, bubble, { alwaysBelow: true })
    const overflow = bubble.getBoundingClientRect().right - (document.documentElement.clientWidth - 8)
    if (overflow > 0) bubble.style.left = `${parseFloat(bubble.style.left) - overflow}px`
  }

  useEffect(() => {
    if (!hovered && !focused) return
    const onKeyDown = (e) => { if (e.key === 'Escape') setDismissed(true) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hovered, focused])

  return (
    <span
      className={`link-tip${hovered ? ' tip-hovered' : ''}${dismissed ? ' tip-dismissed' : ''}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        place(e)
        setHovered(true)
      }}
      onPointerMove={(e) => { if (e.pointerType === 'mouse') place(e) }}
      onPointerLeave={() => {
        setHovered(false)
        if (!focused) setDismissed(false)
      }}
    >
      <a
        href={link.url}
        data-print-url={printUrl(link.url)}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        aria-describedby={noteId}
        onFocus={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          place({ clientX: r.left, clientY: r.bottom })
          setFocused(true)
        }}
        onBlur={() => {
          setFocused(false)
          if (!hovered) setDismissed(false)
        }}
      >
        <span>{link.label} <span className="link-arrow">↗</span></span>
      </a>
      <span id={noteId} hidden>{link.note}</span>
      <span ref={bubbleRef} className="eyebrow link-tip-bubble" aria-hidden="true">{link.note}</span>
    </span>
  )
}

const featuredStack = ['React Native', 'TypeScript', 'Node.js', 'Supabase', 'Render', 'Vercel']

// The grid cards' links and More on GitHub: small purple outlined buttons
const outlineLinkStyle = {
  display: 'inline-flex',
  padding: '4px 10px',
  border: '0.5px solid var(--color-purple-a40)',
  borderRadius: 4,
  fontSize: 10,
  color: 'var(--color-purple-deep)',
  textDecoration: 'none',
  letterSpacing: '0.04em',
  fontFamily: 'var(--font-sans)',
}

// LinkdUp's capstone certificate, opened in the Lightbox like the NJIT diploma in Education
const certificates = [
  {
    image: photoByName['linkdup-certificate'],
    alt: 'NJIT Capstone certificate, second place for LinkdUp in the Spring 2026 YWCC Capstone Showcase',
  },
]

// LinkdUp's screens, from a five-person group run on a local copy of the app: create a
// party, share its code, swipe, vote, lock the plan. The screens cycle in a hover
// preview while the pointer is on the card, and the Screenshots button opens them in
// the Lightbox (touch and keyboard too).
const screenshots = [
  { image: photoByName['linkdup-screen-1'], alt: 'LinkdUp create-party screen, a party named Saturday Night Crew' },
  { image: photoByName['linkdup-screen-2'], alt: 'LinkdUp invite screen, the code ARRJWK for friends to join with' },
  { image: photoByName['linkdup-screen-3'], alt: 'LinkdUp swipe screen, Liberty Science Center on card 4 of 10, rated 4.5 and 6.9 miles away' },
  { image: photoByName['linkdup-screen-4'], alt: "LinkdUp group vote, Razza in Jersey City as the group's top pick, with Yes and No buttons" },
  { image: photoByName['linkdup-screen-5'], alt: 'LinkdUp confirmation screen, Razza on Saturday, April 8, 2028 at 7:00 PM with five attendees' },
]

// The card holds two hover previews (HoverPreview), picked out by these classes
const SCREENS = '.linkdup-screens'
const CERTIFICATE = '.certificate-preview'

// The Certificate button shows the certificate's preview the way the NJIT card shows
// the diploma's, but only while the pointer is over the button. The preview sits in
// the card's coordinates, always below the pointer (like the Live Demo note), so it
// never covers the card's content above the button.
const cardOf = (e) => e.currentTarget.closest('.featured-card')
const certificatePreviewProps = {
  onPointerMove: (e) => followPointer(e, cardOf(e), { alwaysBelow: true, follower: CERTIFICATE }),
  onPointerLeave: (e) => hideFollower(e, cardOf(e), { follower: CERTIFICATE }),
}

export default function Projects({ isVisible }) {
  const sectionRef = useRef(null)
  const tlRef = useRef(null)
  // What the Lightbox shows (the certificate or the screens), and which one; index null
  // when it's closed. Closing keeps the photos, so the closing fade still has them.
  const [lightbox, setLightbox] = useState({ photos: certificates, index: null })
  // Whether a mouse is on the LinkdUp card, which cycles its screens preview. It keeps
  // cycling while the preview hides over a button, and starts again from the first
  // screen only once the pointer leaves the card.
  const [screensActive, setScreensActive] = useState(false)
  const [caseStudyOpen, setCaseStudyOpen] = useState(false)

  // The screens preview follows a mouse over the card, but not over its buttons and
  // links, which have their own (the certificate's) or none
  const screensPreviewProps = {
    onPointerMove: (e) => {
      if (e.pointerType !== 'mouse') return
      if (e.target.closest('a, button')) hideFollower(e, e.currentTarget, { follower: SCREENS })
      else followPointer(e, e.currentTarget, { follower: SCREENS })
      setScreensActive(true)
    },
    onPointerLeave: (e) => {
      hideFollower(e, e.currentTarget, { follower: SCREENS })
      setScreensActive(false)
    },
  }
  const openLightbox = (e, photos) => {
    // A tap fires mousemove first, so don't leave the card tilted behind the Lightbox
    resetTilt(cardOf(e))
    setLightbox({ photos, index: 0 })
  }

  // Hidden until the first entrance below: the starting state, set on mount
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    gsap.set(section.querySelectorAll('[data-animate]'), entranceStart({ y: 30, opacity: 0 }))
    gsap.set(section.querySelector('.featured-card'), { opacity: 0 })
    gsap.set(section.querySelectorAll('.grid-card'), entranceStart({ y: 30, opacity: 0, rotateX: 5 }))
  }, [])

  // Animate in once, on first entrance — never reverses or re-triggers
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (isVisible && !tlRef.current) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to(section.querySelectorAll('[data-animate]'), entranceEnd({ y: 0, opacity: 1, stagger: 0.07, duration: 0.7 }))
        .to(section.querySelector('.featured-card'), { opacity: 1, duration: 0.8 }, '-=0.4')
        .to(section.querySelectorAll('.grid-card'), entranceEnd({ y: 0, opacity: 1, rotateX: 0, stagger: 0.12, duration: 0.7 }), '-=0.3')
      tlRef.current = tl
    }
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="page-section fit-content"
      style={{ background: 'var(--color-paper)', borderBottom: '0.5px solid var(--color-line)' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '200px 1fr',
          height: '100%',
          paddingTop: 56,
        }}
      >
        {/* Left column */}
        <div
          style={{
            padding: '48px 32px 40px',
            borderRight: '0.5px solid var(--color-line)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            {/* The visible title is the section's heading; the screen-reader prefix
                keeps its nav label ("Projects") first when navigating by heading */}
            <h2
              data-animate
              className="section-intro-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(26px, 2.8vw, 36px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                color: 'var(--color-ink)',
                marginBottom: 16,
              }}
            >
              <span className="sr-only">Projects: </span>
              What I've{' '}
              <br />
              actually{' '}
              <br />
              built<span style={{ color: 'var(--color-purple)' }}>.</span>
            </h2>
            <p data-animate style={{ color: 'var(--color-muted)', fontSize: 12, lineHeight: 1.85, marginBottom: 24 }}>
              Projects I can speak to in full, start to finish.
            </p>
          </div>
        </div>

        {/* Right column */}
        <div style={{ padding: '32px 48px', display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Featured card. position: relative makes the card the frame of its two
              previews, the screens and the certificate (followPointer places them in
              the card's coordinates). */}
          <div
            className="featured-card tilt-card"
            onMouseMove={(e) => handleTilt(e, e.currentTarget)}
            onMouseLeave={(e) => resetTilt(e.currentTarget)}
            {...screensPreviewProps}
            style={{
              background: 'var(--color-feature)',
              borderRadius: 4,
              padding: '28px 32px',
              border: '0.5px solid var(--color-feature-edge)',
              position: 'relative',
            }}
          >
            {/* Award badge, with the project's dates at the right (the eyebrow dates
                Experience and Education use) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 14 }}>
              <span className="pill pill-feature-purple" style={{ fontSize: 9 }}>
                2nd Place, NJIT CS/IT 491 Capstone 2026
              </span>
              <span className="eyebrow" style={{ color: 'var(--color-feature-faint)' }}>Jan 2026 to May 2026</span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 26,
                color: 'var(--color-feature-text)',
                letterSpacing: '-0.02em',
                marginBottom: 4,
              }}
            >
              LinkdUp
            </h3>
            <div style={{ fontSize: 12, color: 'var(--color-feature-faint)', marginBottom: 12 }}>
              Mobile-first web app that helps groups plan meetups
            </div>

            <p style={{ fontSize: 12, color: 'var(--color-feature-soft)', lineHeight: 1.85, marginBottom: 16 }}>
              Backend engineer on a five-person team for a{' '}
              <strong style={{ color: 'var(--color-feature-text)', fontWeight: 500 }}>production app live at linkdup.app</strong>. I built a locked-step swipe-voting engine that syncs every party member in real time over Supabase Realtime websockets. I integrated the{' '}
              <strong style={{ color: 'var(--color-feature-text)', fontWeight: 500 }}>Google Places API</strong> for venue discovery at the geographic midpoint and the{' '}
              <strong style={{ color: 'var(--color-feature-text)', fontWeight: 500 }}>Google Calendar API</strong> for one-click event export. It also has a TikTok-style social feed, a followers and block system, and 27+ schema migrations with row-level security.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
              {featuredStack.map((s) => (
                <span key={s} className="pill pill-dark" style={{ fontSize: 10 }}>{s}</span>
              ))}
            </div>

            {/* Wraps on narrow screens, where the five don't fit on one line */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href="https://linkdup.app"
                data-print-url={printUrl('https://linkdup.app')}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  background: 'var(--color-night-purple)',
                  borderRadius: 4,
                  fontSize: 11,
                  color: 'var(--color-white)',
                  textDecoration: 'none',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <span>Live site <span className="link-arrow">↗</span></span>
              </a>
              <button
                type="button"
                aria-label="View screenshots: LinkdUp"
                aria-haspopup="dialog"
                onClick={(e) => openLightbox(e, screenshots)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  border: '0.5px solid var(--color-feature-outline)',
                  borderRadius: 4,
                  fontSize: 11,
                  color: 'var(--color-feature-soft)',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Screenshots
              </button>
              <a
                href="https://github.com/iaalcantara17/LinkdUp"
                data-print-url={printUrl('https://github.com/iaalcantara17/LinkdUp')}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  border: '0.5px solid var(--color-feature-outline)',
                  borderRadius: 4,
                  fontSize: 11,
                  color: 'var(--color-feature-soft)',
                  textDecoration: 'none',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <span>GitHub <span className="link-arrow">↗</span></span>
              </a>
              {/* Opens the certificate in the Lightbox, not a new tab, so no ↗ */}
              <button
                type="button"
                aria-label="View certificate: LinkdUp, 2nd Place, NJIT CS/IT 491 Capstone 2026"
                aria-haspopup="dialog"
                {...certificatePreviewProps}
                onClick={(e) => openLightbox(e, certificates)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  border: '0.5px solid var(--color-feature-outline)',
                  borderRadius: 4,
                  fontSize: 11,
                  color: 'var(--color-feature-soft)',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Certificate
              </button>
              <button
                type="button"
                aria-label="Read the case study: LinkdUp"
                aria-haspopup="dialog"
                onClick={(e) => {
                  resetTilt(cardOf(e))
                  setCaseStudyOpen(true)
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  border: '0.5px solid var(--color-feature-outline)',
                  borderRadius: 4,
                  fontSize: 11,
                  color: 'var(--color-feature-soft)',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Case study
              </button>
            </div>

            <HoverPreview images={[certificates[0].image]} className="certificate-preview" />
            <HoverPreview images={screenshots.map((s) => s.image)} active={screensActive} className="linkdup-screens" />
          </div>

          {/* Grid cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

            {/* SFort95 Compiler */}
            <div
              className="grid-card tilt-card"
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 4,
                padding: '22px 24px',
                border: '0.5px solid var(--color-line)',
              }}
            >
              {/* Kicker, with the project's dates at the right */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                <span className="eyebrow" style={{ color: 'var(--color-muted)' }}>Systems · Compiler</span>
                <span className="eyebrow" style={{ color: 'var(--color-muted)' }}>Mar 2024 to Apr 2024</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 18,
                  color: 'var(--color-ink)',
                  letterSpacing: '-0.02em',
                  marginBottom: 8,
                }}
              >
                SFort95 Compiler
              </h3>
              <p style={{ fontSize: 12, color: 'var(--color-muted)', lineHeight: 1.85, marginBottom: 12 }}>
                A full three-stage compiler in <strong style={{ color: 'var(--color-ink)', fontWeight: 500 }}>C++</strong>. A state-based lexical analyzer tokenizes the source. A recursive-descent parser handles operator precedence, and an interpreter runs the parsed AST with Fortran95-compliant semantics. Runtime checks catch undefined variables, type mismatches, and division by zero early.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                {['C++', 'Git', 'Lexer', 'Parser', 'AST'].map((s) => (
                  <span key={s} className="pill" style={{ fontSize: 9 }}>{s}</span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  { label: 'Lexer', url: 'https://github.com/iaalcantara17/Lexical-Analyzer-for-SFort95-Language' },
                  { label: 'Parser', url: 'https://github.com/iaalcantara17/Parser-for-SFort95-Language' },
                  { label: 'Interpreter', url: 'https://github.com/iaalcantara17/SFort95-Interpreter' },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.url}
                    data-print-url={printUrl(l.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={outlineLinkStyle}
                  >
                    <span>{l.label} <span className="link-arrow">↗</span></span>
                  </a>
                ))}
              </div>
            </div>

            {/* Data Analysis App. position: relative makes the card the Live Demo
                note's frame (NoteLink places it in the card's coordinates). */}
            <div
              className="grid-card tilt-card"
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 4,
                padding: '22px 24px',
                border: '0.5px solid var(--color-line)',
                position: 'relative',
              }}
            >
              {/* Kicker, with the project's dates at the right */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                <span className="eyebrow" style={{ color: 'var(--color-muted)' }}>Machine Learning · Python</span>
                <span className="eyebrow" style={{ color: 'var(--color-muted)' }}>Nov 2024 to Dec 2024</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 18,
                  color: 'var(--color-ink)',
                  letterSpacing: '-0.02em',
                  marginBottom: 8,
                }}
              >
                Data Analysis App
              </h3>
              <p style={{ fontSize: 12, color: 'var(--color-muted)', lineHeight: 1.85, marginBottom: 12 }}>
                Upload any CSV, pick your target, and watch it go. The app handles missing values, scaling, and encoding for you. I built the full regression pipeline on a{' '}
                <strong style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Gradient Boosting Regressor</strong>, with real-time prediction and visualizations that update as you explore. Built with NJIT classmates Nekhi Glover and Yash Amin.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                {['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy'].map((s) => (
                  <span key={s} className="pill" style={{ fontSize: 9 }}>{s}</span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  // The demo runs on Streamlit, which puts idle apps to sleep
                  { label: 'Live Demo', url: 'https://milestone-4-data-analysis.streamlit.app/', note: 'The demo can take a few seconds to wake up.' },
                  { label: 'GitHub', url: 'https://github.com/iaalcantara17/Data-Analysis-App' },
                ].map((l) =>
                  l.note ? (
                    <NoteLink key={l.label} link={l} style={outlineLinkStyle} />
                  ) : (
                    <a key={l.label} href={l.url} data-print-url={printUrl(l.url)} target="_blank" rel="noopener noreferrer" style={outlineLinkStyle}>
                      <span>{l.label} <span className="link-arrow">↗</span></span>
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* The rest of the projects, on GitHub, under a rule at the end */}
          <div
            style={{
              borderTop: '0.5px solid var(--color-line)',
              paddingTop: 14,
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <a
              href="https://github.com/iaalcantara17"
              data-print-url={printUrl('https://github.com/iaalcantara17')}
              target="_blank"
              rel="noopener noreferrer"
              style={outlineLinkStyle}
            >
              <span>More on GitHub <span className="link-arrow">↗</span></span>
            </a>
          </div>
        </div>
      </div>

      <LazyLightbox
        photos={lightbox.photos}
        index={lightbox.index}
        onClose={() => setLightbox((l) => ({ ...l, index: null }))}
        onNavigate={(index) => setLightbox((l) => ({ ...l, index }))}
      />
      {/* Outside the card: its tilt transform would make it the frame of a fixed child */}
      <CaseStudyDialog open={caseStudyOpen} onClose={() => setCaseStudyOpen(false)} />
    </section>
  )
}
