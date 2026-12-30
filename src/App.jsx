import { useEffect, useRef, useState } from 'react'
import { mission, missionActions } from './mission.js'
import './App.css'

const MISSION_LENGTH = 60

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
}

function Header({ screen }) {
  return (
    <header className="topbar">
      <div className="brand"><BrandMark /><span>COMMS<span className="brand-accent">CLUTCH</span></span></div>
      <div className="topbar-status"><span className="status-dot" />{screen === 'playing' ? 'MISSION LIVE' : 'LOCAL CO-OP'}</div>
      <div className="topbar-index">FIELD SIMULATION <span>/ 001</span></div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>COMMS CLUTCH <i>/</i> BLACKOUT PROTOCOL</span>
      <span>ONE DEVICE <i>·</i> TWO OPERATORS <i>·</i> TALK IT OUT</span>
    </footer>
  )
}

function Menu({ onStart, onHowToPlay }) {
  return (
    <main className="main-content menu-screen">
      <section className="menu-copy">
        <div className="eyebrow"><span className="eyebrow-line" />TACTICAL COMMS SIMULATION <span className="eyebrow-id">NO. 001</span></div>
        <h1>COMMS<br /><span>CLUTCH</span></h1>
        <p className="tagline">Two Players. One Mission.<br />Zero Room for Miscommunication.</p>
        <p className="menu-description">One of you has the intel. One of you has the controls. Your only link is the voice between you.</p>
        <div className="menu-actions">
          <button className="button button-primary" type="button" onClick={onStart}>START MISSION <span className="button-arrow" aria-hidden="true">↗</span></button>
          <button className="button button-secondary" type="button" onClick={onHowToPlay}>HOW TO PLAY <span aria-hidden="true">＋</span></button>
        </div>
        <div className="menu-meta"><span><i /> READY FOR DEPLOYMENT</span><span>MISSION: {mission.name.toUpperCase()}</span></div>
      </section>
      <aside className="menu-visual" aria-label={`${mission.name} mission status`}>
        <div className="visual-topline"><span>OPS / LIVE FEED</span><span>SECURE 01</span></div>
        <div className="radar-art" aria-hidden="true"><div className="radar-grid" /><div className="radar-ring radar-ring-one" /><div className="radar-ring radar-ring-two" /><div className="radar-ring radar-ring-three" /><span className="radar-center" /><span className="radar-ping radar-ping-one" /><span className="radar-ping radar-ping-two" /><span className="radar-line" /><div className="radar-caption"><span>SECURE LINK</span><strong>READY</strong></div></div>
        <div className="visual-mission"><div><span className="micro-label">CURRENT OPERATION</span><h2>{mission.name}</h2></div><span className="visual-arrow" aria-hidden="true">↗</span></div>
        <div className="visual-stats"><span><b>02</b> OPERATORS</span><span><b>60</b> SECONDS</span><span><b>04</b> ACTIONS</span></div>
      </aside>
    </main>
  )
}

function HowToPlay({ onBack, onStart }) {
  return (
    <main className="main-content content-screen">
      <div className="section-heading"><div className="eyebrow"><span className="eyebrow-line" />FIELD MANUAL <span className="eyebrow-id">01 / 03</span></div><h1>HOW TO <span>PLAY</span></h1><p>A clean comms channel is your only advantage.</p></div>
      <div className="instruction-grid">
        <article className="instruction-card"><span className="instruction-number">01</span><span className="instruction-role">CALLER</span><h2>Read the intel.</h2><p>Study the private briefing and memorize the four actions in order. Keep the screen to yourself.</p></article>
        <article className="instruction-card"><span className="instruction-number">02</span><span className="instruction-role">HANDOFF</span><h2>Pass the station.</h2><p>Hand the device to the Operator. From here on, Caller communicates verbally only.</p></article>
        <article className="instruction-card"><span className="instruction-number">03</span><span className="instruction-role">OPERATOR</span><h2>Trust the callouts.</h2><p>Select the actions in the order you hear them. Wrong picks count as mistakes but do not advance the sequence.</p></article>
      </div>
      <div className="screen-actions"><button className="button button-secondary" type="button" onClick={onBack}>← BACK</button><button className="button button-primary" type="button" onClick={onStart}>START MISSION <span className="button-arrow" aria-hidden="true">↗</span></button></div>
    </main>
  )
}

function CallerBriefing({ onHandoff }) {
  return (
    <main className="main-content content-screen briefing-screen">
      <div className="screen-kicker"><span>01</span> / CLASSIFIED BRIEFING <span className="kicker-spacer" /> CALLER ONLY</div>
      <div className="briefing-heading"><div><div className="eyebrow"><span className="eyebrow-line" />MISSION INTEL</div><h1>{mission.name}</h1><p>{mission.briefing}</p></div><div className="classification-stamp">EYES<br />ONLY</div></div>
      <section className="briefing-panel" aria-label="Private mission sequence">
        <div className="panel-heading"><div><span className="micro-label">YOUR CALLOUT ORDER</span><h2>Four actions. Say them clearly.</h2></div><span className="private-badge"><i />PRIVATE</span></div>
        <ol className="sequence-list">
          {mission.sequence.map((actionId, index) => {
            const action = missionActions.find((item) => item.id === actionId)
            return <li className="sequence-row" key={actionId}><span className="sequence-index">0{index + 1}</span><div className="sequence-copy"><h3>{action.label}</h3><p>{action.briefingLine}</p></div><span className="sequence-mark" aria-hidden="true">↗</span></li>
          })}
        </ol>
        <p className="briefing-reminder"><span aria-hidden="true">◆</span>Memorize the order. The Operator must not see this screen.</p>
      </section>
      <div className="screen-actions briefing-actions"><span className="action-note">When the Caller is ready, hand over the device.</span><button className="button button-primary" type="button" onClick={onHandoff}>HAND OFF TO OPERATOR <span className="button-arrow" aria-hidden="true">↗</span></button></div>
    </main>
  )
}

function Handoff({ onBegin }) {
  return (
    <main className="main-content handoff-screen">
      <div className="handoff-symbol"><span>01</span><i /><span>02</span></div>
      <div className="eyebrow"><span className="eyebrow-line" />CHANGE OF OPERATOR</div>
      <h1>PASS THE<br /><span>COMMS.</span></h1>
      <p className="handoff-lead">Caller: your briefing is over. From now on, communicate <strong>verbally only.</strong></p>
      <p className="handoff-copy">Operator: take the controls, listen closely, and enter the four actions before the clock runs out. No peeking back at the briefing.</p>
      <div className="handoff-warning"><span>!</span>Once the mission starts, the 60-second clock does not stop.</div>
      <button className="button button-primary" type="button" onClick={onBegin}>OPERATOR READY — BEGIN <span className="button-arrow" aria-hidden="true">↗</span></button>
    </main>
  )
}

function OperatorMission({ correctActions, mistakes, remaining, feedback, isSubmitting, onAction }) {
  const timerPercent = (remaining / MISSION_LENGTH) * 100

  return (
    <main className="main-content operator-screen">
      <div className="screen-kicker"><span>03</span> / OPERATOR INTERFACE <span className="kicker-spacer" /> LIVE OPERATION</div>
      <div className="operator-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{mission.name.toUpperCase()}</div><h1>Execute the<br /><span>protocol.</span></h1><p>Listen to your Caller. Select each action in the order you hear it.</p></div><div className="timer-card" aria-label={`${remaining} seconds remaining`}><span className="micro-label">TIME LEFT</span><strong className={remaining <= 15 ? 'timer-urgent' : ''}>{String(remaining).padStart(2, '0')}<small>s</small></strong><div className="timer-track"><span style={{ width: `${timerPercent}%` }} /></div></div></div>
      <section className="operator-console">
        <div className="console-heading"><div><span className="micro-label">AVAILABLE ACTIONS</span><h2>Enter the callout</h2></div><div className="operator-stats"><span><b>{String(correctActions).padStart(2, '0')}</b> / 04 DONE</span><span><b>{String(mistakes).padStart(2, '0')}</b> MISTAKES</span></div></div>
        <div className="progress-track" aria-label={`${correctActions} of 4 correct actions completed`}>{mission.sequence.map((actionId, index) => <span className={index < correctActions ? 'progress-step is-complete' : 'progress-step'} key={actionId}><i />ACTION 0{index + 1}</span>)}</div>
        <div className="action-grid">{missionActions.map((action, index) => <button className="action-button" type="button" key={action.id} disabled={isSubmitting} onClick={() => onAction(action.id)}><span className="action-key">0{index + 1}</span><span className="action-button-copy"><strong>{action.label}</strong><small>{action.operatorHint}</small></span><span className="action-button-arrow" aria-hidden="true">↗</span></button>)}</div>
        <div className={`feedback-line ${feedback?.type === 'error' ? 'feedback-error' : ''}`} role="status" aria-live="polite"><span className="feedback-indicator" />{feedback?.message ?? 'Awaiting Caller communication…'}</div>
      </section>
      <div className="operator-footer"><span><i />CALLER LINK ACTIVE</span><span>WRONG ACTIONS COUNT AS MISTAKES — SEQUENCE DOES NOT ADVANCE</span></div>
    </main>
  )
}

function Results({ outcome, correctActions, mistakes, remaining, onReplay }) {
  const attempts = correctActions + mistakes
  const accuracy = attempts ? Math.round((correctActions / attempts) * 100) : 0
  const score = Math.max(0, correctActions * 250 + remaining * 10 - mistakes * 75)
  const success = outcome === 'success'

  return (
    <main className="main-content results-screen">
      <div className="screen-kicker"><span>04</span> / MISSION DEBRIEF <span className="kicker-spacer" />{success ? 'OBJECTIVE COMPLETE' : 'MISSION ENDED'}</div>
      <div className={`result-emblem ${success ? 'result-success' : 'result-failure'}`} aria-hidden="true"><span>{success ? '✓' : '×'}</span></div>
      <div className="result-heading"><div className="eyebrow"><span className="eyebrow-line" />{mission.name.toUpperCase()}</div><h1>{success ? 'Protocol secured.' : 'Signal lost.'}</h1><p>{success ? 'Clean execution. You made every second count.' : 'Time ran out before the full sequence was complete.'}</p></div>
      <section className="results-panel" aria-label="Mission results"><div className="score-block"><span className="micro-label">FINAL SCORE</span><strong>{score.toLocaleString()}</strong><span>250 / ACTION · +10 / SEC · −75 / MISTAKE</span></div><div className="result-metrics"><div><span>ACCURACY</span><strong>{accuracy}<small>%</small></strong></div><div><span>CORRECT ACTIONS</span><strong>{correctActions}<small> / 4</small></strong></div><div><span>MISTAKES</span><strong>{mistakes}</strong></div><div><span>TIME REMAINING</span><strong>{remaining}<small>s</small></strong></div></div></section>
      <div className="results-bottom"><p>{success ? 'Great teamwork. Ready to run it again?' : 'Reset, regroup, and try the protocol again.'}</p><button className="button button-primary" type="button" onClick={onReplay}>REPLAY MISSION <span className="button-arrow" aria-hidden="true">↻</span></button></div>
    </main>
  )
}

function App() {
  const [screen, setScreen] = useState('menu')
  const [correctActions, setCorrectActions] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [remaining, setRemaining] = useState(MISSION_LENGTH)
  const [outcome, setOutcome] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const deadlineRef = useRef(null)
  const submissionLockRef = useRef(false)
  const feedbackTimeoutRef = useRef(null)

  useEffect(() => {
    if (screen !== 'playing') return undefined

    const updateClock = () => {
      const secondsLeft = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))
      setRemaining(secondsLeft)
      if (secondsLeft === 0) {
        setOutcome('failure')
        setScreen('results')
      }
    }

    updateClock()
    const intervalId = window.setInterval(updateClock, 100)
    return () => window.clearInterval(intervalId)
  }, [screen])

  useEffect(() => () => {
    if (feedbackTimeoutRef.current) window.clearTimeout(feedbackTimeoutRef.current)
  }, [])

  function resetMission() {
    if (feedbackTimeoutRef.current) window.clearTimeout(feedbackTimeoutRef.current)
    deadlineRef.current = null
    submissionLockRef.current = false
    setCorrectActions(0)
    setMistakes(0)
    setRemaining(MISSION_LENGTH)
    setOutcome(null)
    setFeedback(null)
    setIsSubmitting(false)
  }

  function startMission() {
    resetMission()
    setScreen('briefing')
  }

  function beginOperation() {
    resetMission()
    deadlineRef.current = Date.now() + MISSION_LENGTH * 1000
    setScreen('playing')
  }

  function submitAction(actionId) {
    if (submissionLockRef.current || screen !== 'playing') return
    const submittedAt = Date.now()
    if (submittedAt >= deadlineRef.current) {
      setRemaining(0)
      setOutcome('failure')
      setScreen('results')
      return
    }

    submissionLockRef.current = true
    setIsSubmitting(true)
    const nextCorrectCount = correctActions + (actionId === mission.sequence[correctActions] ? 1 : 0)

    if (nextCorrectCount > correctActions) {
      setCorrectActions(nextCorrectCount)
      setFeedback({ type: 'success', message: `Correct callout — action ${nextCorrectCount} of 4 confirmed.` })
      if (nextCorrectCount === mission.sequence.length) {
        setRemaining(Math.ceil((deadlineRef.current - submittedAt) / 1000))
        setOutcome('success')
        setScreen('results')
        return
      }
    } else {
      setMistakes((current) => current + 1)
      setFeedback({ type: 'error', message: 'Incorrect action — listen for the next callout. Sequence unchanged.' })
    }

    feedbackTimeoutRef.current = window.setTimeout(() => {
      submissionLockRef.current = false
      setIsSubmitting(false)
    }, 450)
  }

  let content
  if (screen === 'menu') content = <Menu onStart={startMission} onHowToPlay={() => setScreen('how-to-play')} />
  else if (screen === 'how-to-play') content = <HowToPlay onBack={() => setScreen('menu')} onStart={startMission} />
  else if (screen === 'briefing') content = <CallerBriefing onHandoff={() => setScreen('handoff')} />
  else if (screen === 'handoff') content = <Handoff onBegin={beginOperation} />
  else if (screen === 'playing') content = <OperatorMission correctActions={correctActions} mistakes={mistakes} remaining={remaining} feedback={feedback} isSubmitting={isSubmitting} onAction={submitAction} />
  else content = <Results outcome={outcome} correctActions={correctActions} mistakes={mistakes} remaining={remaining} onReplay={startMission} />

  return <div className="game-shell"><Header screen={screen} />{content}<Footer /></div>
}

export default App
