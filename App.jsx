import React, { useMemo, useState } from "react";
import {
  Heart, Sparkles, LockKeyhole, Stethoscope, Brain, Gift, Volume2,
  ArrowRight, Check, RefreshCw, Moon, Star, ShieldCheck, PartyPopper
} from "lucide-react";

const MISSIONS = [
  { id: "quiz", title: "Personality scan", subtitle: "Discover your highly questionable classification.", icon: Brain, tag: "01" },
  { id: "hidden", title: "Classified message", subtitle: "Find what Batman is hiding.", icon: LockKeyhole, tag: "02" },
  { id: "mind", title: "Mind-reading test", subtitle: "I can definitely read your mind. Probably.", icon: Sparkles, tag: "03" },
  { id: "treatment", title: "Choose your treatment", subtitle: "Medical science has left the chat.", icon: Stethoscope, tag: "04" },
  { id: "memory", title: "Tiny memory game", subtitle: "Match the chaos. No pressure.", icon: Star, tag: "05" },
  { id: "surprise", title: "Random surprise", subtitle: "Open a mystery box of nonsense.", icon: Gift, tag: "06" },
  { id: "compliment", title: "Compliment machine", subtitle: "A suspiciously affectionate machine.", icon: Heart, tag: "07" },
];

const compliments = [
  "Your sarcasm levels are medically impressive.",
  "You are dangerously good at being yourself.",
  "Your laugh deserves its own national holiday.",
  "You make ordinary days considerably less ordinary.",
  "Even your pretending-not-to-care act is iconic.",
  "10/10 human. Terrible at accepting compliments.",
  "You are the plot twist this boring universe needed.",
  "Batman has reviewed the evidence. You are pretty awesome."
];

const surprises = [
  "🚨 BREAKING: Local girl continues to be ridiculously adorable. Sources: Batman, who is obviously reliable.",
  "🐧 A penguin has been appointed your temporary bodyguard. He has no qualifications.",
  "🍓 Your daily allowance has been increased to unlimited snacks and zero unnecessary stress.",
  "🛸 Aliens reviewed your file and said, 'Understandable. We would also be a fan.'",
  "🧦 One invisible sock has been sacrificed in your honour. Its service will be remembered.",
  "🎖️ You have been promoted to Chief Executive Officer of Doing Absolutely Nothing Today."
];

const treatmentOptions = [
  ["🍓", "Strawberry-powered nap", "Prescription: one comfortable rest and absolutely no productivity guilt."],
  ["🎧", "Premium playlist injection", "Side effects may include dramatic staring out of windows."],
  ["🐈", "Emergency cat-video therapy", "A highly unofficial dose of tiny paws and nonsense."],
  ["🛌", "Royal blanket protocol", "All responsibilities have been temporarily sent to voicemail."]
];

const quizResults = [
  ["CHAOTIC SUNSHINE", "You bring unpredictable energy and somehow make it work. A public safety concern, but a beloved one."],
  ["PROFESSIONAL ROASTER", "Your sarcasm is a full-time department. HR has tried to intervene. HR is now scared."],
  ["MYSTERY LEGEND", "Nobody knows what you are thinking. Including you. The mystery is part of the brand."],
  ["SECRET SOFTIE", "You act unbothered, but the evidence suggests a tiny soft corner. Denial will not change the report."]
];

const pairs = ["🦇", "🍓", "⭐", "🐧", "🎧", "🌙"];

function App() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState([]);
  const [active, setActive] = useState("");
  const [restMode, setRestMode] = useState(false);
  const [hiddenFound, setHiddenFound] = useState(false);
  const [quizChoice, setQuizChoice] = useState("");
  const [mindChoice, setMindChoice] = useState("");
  const [treatment, setTreatment] = useState(-1);
  const [surprise, setSurprise] = useState("");
  const [compliment, setCompliment] = useState("");
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [voiceOpen, setVoiceOpen] = useState(false);

  const deck = useMemo(() => [...pairs, ...pairs].sort(() => Math.random() - 0.5), []);
  const done = (id) => setCompleted((old) => old.includes(id) ? old : [...old, id]);
  const openMission = (id) => { setActive(id); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goBack = () => { setActive(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const resetMemory = () => { setFlipped([]); setMatched([]); };
  const flipCard = (i) => {
    if (flipped.includes(i) || matched.includes(i) || flipped.length === 2) return;
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length === 2) {
      if (deck[next[0]] === deck[next[1]]) {
        setTimeout(() => { setMatched((m) => [...m, ...next]); setFlipped([]); }, 450);
      } else {
        setTimeout(() => setFlipped([]), 850);
      }
    }
  };

  const finishMission = (id) => { done(id); goBack(); };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => {e.preventDefault(); goBack();}}>
          <span className="brand-mark">🦇</span><span>SHASTI<span className="pink">.EXE</span></span>
        </a>
        <span className="top-status"><span className="status-dot" /> SYSTEM ONLINE</span>
      </header>

      {!started ? (
        <section className="hero panel">
          <div className="eyebrow"><span className="pulse" /> UNOFFICIAL EMERGENCY BROADCAST</div>
          <div className="hero-art">
            <div className="orbit orbit-a">✦</div><div className="orbit orbit-b">♡</div>
            <div className="hero-emoji">🧸</div><div className="mini-sticker sticker-a">BATMAN APPROVED</div><div className="mini-sticker sticker-b">100% NONSENSE</div>
          </div>
          <p className="kicker">CONFIDENTIAL PATIENT FILE / #SH-001</p>
          <h1>Operation:<br/><span>Stop Being</span><br/>So Dramatic.</h1>
          <p className="hero-copy">A very serious, definitely certified recovery system has been activated for <strong>Shasti</strong>.</p>
          <div className="alert-card"><span>🚨</span><div><strong>WARNING: EXTREME SASS DETECTED</strong><small>Patient is reportedly refusing to admit that this is cute.</small></div></div>
          <button className="primary-btn" onClick={() => setStarted(true)}>Enter the chaos <ArrowRight size={18}/></button>
          <p className="micro-note">A gift from Batman. No capes were harmed.</p>
        </section>
      ) : active ? (
        <section className="mission-view panel">
          <button className="back-btn" onClick={goBack}>← Back to mission control</button>
          {active === "quiz" && <><div className="mission-icon">🧠</div><p className="kicker">MISSION 01 / PERSONALITY SCAN</p><h2>What kind of chaos are you?</h2><p className="muted">Choose the option that feels most like your operating system.</p>
            <div className="choice-list">
              {["I roast people as a love language.","I disappear into my own mysterious universe.","I pretend I don't care. Oscar-worthy performance.","I bring chaos, snacks and questionable decisions."].map((x,i)=><button className={`choice ${quizChoice===String(i)? "selected":""}`} key={x} onClick={()=>setQuizChoice(String(i))}>{x}<span>{["😈","🌙","🫣","🍿"][i]}</span></button>)}
            </div>
            {quizChoice!=="" && <div className="result-card"><span className="result-label">OFFICIAL UNOFFICIAL RESULT</span><h3>{quizResults[Number(quizChoice)][0]}</h3><p>{quizResults[Number(quizChoice)][1]}</p><button className="primary-btn small" onClick={()=>finishMission("quiz")}>Accept my diagnosis <Check size={16}/></button></div>}
          </>}

          {active === "hidden" && <><div className="mission-icon">🔐</div><p className="kicker">MISSION 02 / CLASSIFIED</p><h2>There is a message hiding here.</h2><p className="muted">Tap the suspicious objects. Batman has terrible hiding skills.</p>
            <div className="hidden-grid">{["🦇","🍓","⭐","🧸","🌙","💌","🐧","🎀","🔒"].map((v,i)=><button key={i} className="hidden-tile" onClick={()=>{if(i===5)setHiddenFound(true);}}>{v}</button>)}</div>
            {hiddenFound ? <div className="result-card"><h3>YOU FOUND IT 💌</h3><p>Plot twist: someone thinks you're pretty wonderful. Yes, it's Batman. Don't make it weird.</p><button className="primary-btn small" onClick={()=>finishMission("hidden")}>Mission complete <Check size={16}/></button></div> : <p className="hint">Psst... the envelope looks suspicious.</p>}
          </>}

          {active === "mind" && <><div className="mission-icon">🔮</div><p className="kicker">MISSION 03 / MIND READING</p><h2>I'm thinking of something.</h2><p className="muted">You have one chance to prove you have access to Batman's extremely classified brain.</p>
            <div className="choice-list">{["You owe me snacks 🍟","I'm secretly hilarious 😎","You are my favourite notification 💗","All of the above, obviously 🦇"].map((x,i)=><button className={`choice ${mindChoice===String(i)? "selected":""}`} key={x} onClick={()=>setMindChoice(String(i))}>{x}</button>)}</div>
            {mindChoice!=="" && <div className="result-card"><h3>{mindChoice==="3"?"HOW DID YOU KNOW?":"INCORRECT. BUT ACCEPTABLE."}</h3><p>{mindChoice==="3"?"Suspicious. You may be the actual Batman.":"The correct answer was: all of the above. Please update your mind-reading software."}</p><button className="primary-btn small" onClick={()=>finishMission("mind")}>I accept my fate <Check size={16}/></button></div>}
          </>}

          {active === "treatment" && <><div className="mission-icon">🩺</div><p className="kicker">MISSION 04 / TOTALLY FAKE CLINIC</p><h2>Select your highly unofficial treatment.</h2><p className="muted">These are jokes, not medical advice. Real recovery comes first.</p>
            <div className="treatment-grid">{treatmentOptions.map((x,i)=><button key={x[1]} className={`treatment ${treatment===i?"selected":""}`} onClick={()=>setTreatment(i)}><span>{x[0]}</span><strong>{x[1]}</strong><small>{x[2]}</small></button>)}</div>
            {treatment>=0 && <div className="result-card"><h3>ORDER CONFIRMED</h3><p>{treatmentOptions[treatment][2]}</p><button className="primary-btn small" onClick={()=>finishMission("treatment")}>Prescribe nonsense <Check size={16}/></button></div>}
          </>}

          {active === "memory" && <><div className="mission-icon">🃏</div><p className="kicker">MISSION 05 / MEMORY TEST</p><h2>Match the tiny chaos.</h2><p className="muted">Find all six pairs. You can also abandon this mission and go rest. No one is grading you.</p>
            <div className="memory-grid">{deck.map((v,i)=><button key={i} className={`memory-card ${flipped.includes(i)||matched.includes(i)?"revealed":""}`} onClick={()=>flipCard(i)}>{flipped.includes(i)||matched.includes(i)?v:"?"}</button>)}</div>
            <div className="memory-footer"><span>{matched.length/2} / 6 pairs found</span><button className="text-btn" onClick={resetMemory}><RefreshCw size={14}/> Reset</button></div>
            {matched.length===12 && <div className="result-card"><h3>MEMORY UNLOCKED 🏆</h3><p>Your brain cells have successfully clocked in.</p><button className="primary-btn small" onClick={()=>finishMission("memory")}>Collect my medal <Check size={16}/></button></div>}
          </>}

          {active === "surprise" && <><div className="mission-icon">🎁</div><p className="kicker">MISSION 06 / MYSTERY BOX</p><h2>Tap for a random surprise.</h2><p className="muted">The contents have passed absolutely zero quality checks.</p>
            <button className="surprise-box" onClick={()=>setSurprise(surprises[Math.floor(Math.random()*surprises.length)])}><span>🎁</span><strong>DO NOT SHAKE</strong><small>Actually, shake it.</small></button>
            {surprise && <div className="result-card"><p className="surprise-text">{surprise}</p><button className="secondary-btn" onClick={()=>setSurprise(surprises[Math.floor(Math.random()*surprises.length)])}>Another one <RefreshCw size={15}/></button><button className="primary-btn small" onClick={()=>finishMission("surprise")}>Mission complete <Check size={16}/></button></div>}
          </>}

          {active === "compliment" && <><div className="mission-icon">💗</div><p className="kicker">MISSION 07 / COMPLIMENT MACHINE</p><h2>Compliments. Against your will.</h2><p className="muted">Warning: machine may malfunction due to excessive appreciation.</p>
            <div className="compliment-machine"><div className="machine-screen">{compliment || "PRESS THE BUTTON. DON'T BE SHY."}</div><button className="heart-button" onClick={()=>setCompliment(compliments[Math.floor(Math.random()*compliments.length)])}><Heart fill="currentColor"/> GENERATE</button></div>
            {compliment && <button className="primary-btn small" onClick={()=>finishMission("compliment")}>Fine, I accept <Check size={16}/></button>}
          </>}
        </section>
      ) : (
        <section className="dashboard">
          <div className="welcome panel">
            <div><p className="kicker">PATIENT DASHBOARD / SH-001</p><h1>Welcome back,<br/><span>Shasti.</span></h1><p className="muted">Your mission control is ready. Proceed at your own pace, your majesty.</p></div>
            <div className="welcome-sticker">🧸<small>VIP PATIENT</small></div>
          </div>
          <div className="progress-panel panel"><div className="progress-head"><strong>CHAOS COMPLETION</strong><span>{completed.length} / 7</span></div><div className="progress-track"><div className="progress-fill" style={{width:`${completed.length/7*100}%`}}/></div><small>Zero pressure. Rest is also a valid achievement.</small></div>
          <div className="section-heading"><div><p className="kicker">YOUR ASSIGNMENTS</p><h2>Choose your chaos.</h2></div><span className="tiny-stamp">BATMAN'S LIST</span></div>
          <div className="mission-list">{MISSIONS.map((m)=>{const Icon=m.icon;const isDone=completed.includes(m.id);return <button className={`mission-card ${isDone?"is-done":""}`} key={m.id} onClick={()=>openMission(m.id)}><span className="mission-number">{m.tag}</span><span className="mission-symbol"><Icon size={20}/></span><span className="mission-copy"><strong>{m.title}</strong><small>{m.subtitle}</small></span><span className="mission-check">{isDone?<Check size={18}/>:<ArrowRight size={18}/>}</span></button>})}</div>
          <button className="rest-banner" onClick={()=>setRestMode(true)}><Moon size={19}/><span><strong>I'm tired. Let me rest.</strong><small>Skip the missions and go straight to the final surprise.</small></span><ArrowRight size={18}/></button>
          {completed.length===7 && <div className="all-done panel"><PartyPopper/><div><strong>ALL MISSIONS CLEARED.</strong><small>You have officially defeated boredom. Batman is proud.</small></div></div>}
          <button className="final-btn" onClick={()=>setVoiceOpen(true)}>Unlock the final surprise <Heart size={17}/></button>
        </section>
      )}

      {restMode && <FinalReveal onClose={()=>setRestMode(false)} />}
      {voiceOpen && <FinalReveal onClose={()=>setVoiceOpen(false)} />}
      <footer className="footer"><span>🦇 BUILT WITH QUESTIONABLE SCIENCE & AFFECTION</span><span>FROM BATMAN, WITH CHAOS.</span></footer>
    </main>
  );
}

function FinalReveal({onClose}) {
  const [showLetter, setShowLetter] = useState(false);
  return <div className="modal-backdrop"><section className="final-modal panel">
    <button className="modal-close" onClick={onClose}>×</button>
    <div className="certificate"><div className="cert-seal">✦</div><p className="kicker">GOTHAM HEALTH DEPARTMENT / TOTALLY FAKE</p><h2>Officially<br/><span>Too Awesome</span><br/>To Be Ordinary.</h2><p>This certificate is awarded to <strong>SHASTI</strong> for outstanding achievements in sarcasm, surprise attacks and being impossible to ignore.</p><div className="cert-sign">SIGNED: BATMAN 🦇</div></div>
    <div className="letter-block"><p className="kicker">A MESSAGE FROM BATMAN</p><h3>Okay, jokes aside.</h3>
      <p>I know we haven't known each other for very long, but I'm genuinely glad you came into my life. You make ordinary days more interesting, and I like the way you are — including the sarcasm, the roasting and the professional-level pretending that you don't care.</p>
      <p>I wish I could be there right now, but until then, consider this a tiny reminder that someone is thinking about you and rooting for you. Take your time, rest properly and don't feel like you have to entertain anyone.</p>
      <p className="letter-sign">— Batman 🦇</p>
    </div>
    <div className="countdown-card"><span>📅</span><div><strong>NEXT MEETING: CLASSIFIED</strong><small>Countdown will appear when Batman enters the date. For now: something to look forward to.</small></div></div>
    <div className="voice-card"><div className="voice-icon"><Volume2/></div><div><strong>Final classified voice message</strong><small>30–45 seconds. Best experienced with headphones.</small></div></div>
    <audio className="audio-player" controls preload="none"><source src="/voice-message.mp3" type="audio/mpeg"/>Your browser does not support audio.</audio>
    <p className="audio-note">If the audio isn't available yet, Batman still has one task: add his voice note to the website.</p>
    <button className="primary-btn" onClick={onClose}>Close the classified file <Heart size={17}/></button>
  </section></div>;
}

export default App;