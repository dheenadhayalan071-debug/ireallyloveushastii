import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Brain,
  Check,
  Gift,
  Heart,
  LockKeyhole,
  Moon,
  PartyPopper,
  RefreshCw,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import FinalReveal from "./FinalReveal.jsx";

const STORAGE_KEY = "shasti-recovery-protocol:v1";

const MISSIONS = [
  {
    id: "quiz",
    title: "Personality scan",
    subtitle: "Discover your highly questionable classification.",
    icon: Brain,
    tag: "01",
  },
  {
    id: "hidden",
    title: "Classified message",
    subtitle: "Find what Batman is hiding.",
    icon: LockKeyhole,
    tag: "02",
  },
  {
    id: "mind",
    title: "Mind-reading test",
    subtitle: "I can definitely read your mind. Probably.",
    icon: Sparkles,
    tag: "03",
  },
  {
    id: "treatment",
    title: "Choose your treatment",
    subtitle: "Medical science has left the chat.",
    icon: Stethoscope,
    tag: "04",
  },
  {
    id: "memory",
    title: "Tiny memory game",
    subtitle: "Match the chaos. No pressure.",
    icon: Star,
    tag: "05",
  },
  {
    id: "surprise",
    title: "Random surprise",
    subtitle: "Open a mystery box of nonsense.",
    icon: Gift,
    tag: "06",
  },
  {
    id: "compliment",
    title: "Compliment machine",
    subtitle: "A suspiciously affectionate machine.",
    icon: Heart,
    tag: "07",
  },
];

const compliments = [
  "Your sarcasm levels are medically impressive.",
  "You are dangerously good at being yourself.",
  "Your laugh deserves its own national holiday.",
  "You make ordinary days considerably less ordinary.",
  "Even your pretending-not-to-care act is iconic.",
  "10/10 human. Terrible at accepting compliments.",
  "You are the plot twist this boring universe needed.",
  "Batman has reviewed the evidence. You are pretty awesome.",
];

const surprises = [
  "🚨 BREAKING: Local girl continues to be ridiculously adorable. Sources: Batman, who is obviously reliable.",
  "🐧 A penguin has been appointed your temporary bodyguard. He has no qualifications.",
  "🍓 Your daily allowance has been increased to unlimited snacks and zero unnecessary stress.",
  "🛸 Aliens reviewed your file and said, 'Understandable. We would also be a fan.'",
  "🧦 One invisible sock has been sacrificed in your honour. Its service will be remembered.",
  "🎖️ You have been promoted to Chief Executive Officer of Doing Absolutely Nothing Today.",
];

const treatmentOptions = [
  [
    "🍓",
    "Strawberry-powered nap",
    "Prescription: one comfortable rest and absolutely no productivity guilt.",
  ],
  [
    "🎧",
    "Premium playlist injection",
    "Side effects may include dramatic staring out of windows.",
  ],
  [
    "🐈",
    "Emergency cat-video therapy",
    "A highly unofficial dose of tiny paws and nonsense.",
  ],
  [
    "🛌",
    "Royal blanket protocol",
    "All responsibilities have been temporarily sent to voicemail.",
  ],
];

const quizResults = [
  [
    "CHAOTIC SUNSHINE",
    "You bring unpredictable energy and somehow make it work. A public safety concern, but a beloved one.",
  ],
  [
    "PROFESSIONAL ROASTER",
    "Your sarcasm is a full-time department. HR has tried to intervene. HR is now scared.",
  ],
  [
    "MYSTERY LEGEND",
    "Nobody knows what you are thinking. Including you. The mystery is part of the brand.",
  ],
  [
    "SECRET SOFTIE",
    "You act unbothered, but the evidence suggests a tiny soft corner. Denial will not change the report.",
  ],
];

const pairs = ["🦇", "🍓", "⭐", "🐧", "🎧", "🌙"];

function shuffleDeck() {
  const cards = [...pairs, ...pairs];

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]];
  }

  return cards;
}

function pickDifferent(items, current) {
  const candidates = items.filter((item) => item !== current);
  const pool = candidates.length ? candidates : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadProgress() {
  if (typeof window === "undefined") {
    return { started: false, completed: [] };
  }

  try {
    const saved = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) || "null",
    );
    const validIds = new Set(MISSIONS.map((mission) => mission.id));
    const completed = Array.isArray(saved?.completed)
      ? [...new Set(saved.completed.filter((id) => validIds.has(id)))]
      : [];

    return { started: saved?.started === true, completed };
  } catch {
    return { started: false, completed: [] };
  }
}

function scrollToTop() {
  const reduceMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

function ResultCard({ children }) {
  return (
    <div className="result-card" aria-live="polite">
      {children}
    </div>
  );
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [active, setActive] = useState("");
  const [hiddenFound, setHiddenFound] = useState(false);
  const [quizChoice, setQuizChoice] = useState("");
  const [mindChoice, setMindChoice] = useState("");
  const [treatment, setTreatment] = useState(-1);
  const [surprise, setSurprise] = useState("");
  const [compliment, setCompliment] = useState("");
  const [deck, setDeck] = useState(shuffleDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [revealOpen, setRevealOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const [hiddenFeedback, setHiddenFeedback] = useState("");
  const [surpriseNonce, setSurpriseNonce] = useState(0);
  const [complimentNonce, setComplimentNonce] = useState(0);
  const memoryTimers = useRef(new Set());
  const memoryGeneration = useRef(0);
  const missionViewRef = useRef(null);
  const dashboardHeadingRef = useRef(null);
  const { started, completed } = progress;
  const nextMission = MISSIONS.find(
    (mission) => !completed.includes(mission.id),
  );
  const allComplete = completed.length === MISSIONS.length;
  const activeMission = MISSIONS.find((mission) => mission.id === active);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The game still works when storage is unavailable or full.
    }
  }, [progress]);

  useEffect(() => {
    if (!notice) return undefined;

    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (active) {
      missionViewRef.current?.focus({ preventScroll: true });
    } else if (started) {
      dashboardHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [active, started]);

  const clearMemoryTimers = useCallback(() => {
    memoryGeneration.current += 1;
    memoryTimers.current.forEach((timer) => window.clearTimeout(timer));
    memoryTimers.current.clear();
  }, []);

  useEffect(() => {
    return () => clearMemoryTimers();
  }, [clearMemoryTimers]);

  const done = (id) => {
    setProgress((current) => ({
      ...current,
      completed: current.completed.includes(id)
        ? current.completed
        : [...current.completed, id],
    }));
  };

  const openMission = (id) => {
    clearMemoryTimers();
    setNotice(null);
    setFlipped([]);
    setActive(id);
    scrollToTop();
  };

  const goBack = () => {
    clearMemoryTimers();
    setFlipped([]);
    setActive("");
    scrollToTop();
  };

  const resetMemory = () => {
    clearMemoryTimers();
    setFlipped([]);
    setMatched([]);
    setDeck(shuffleDeck());
  };

  const flipCard = (index) => {
    if (
      flipped.includes(index) ||
      matched.includes(index) ||
      flipped.length === 2
    ) {
      return;
    }

    const next = [...flipped, index];
    setFlipped(next);

    if (next.length === 2) {
      const isMatch = deck[next[0]] === deck[next[1]];
      const generation = memoryGeneration.current;
      const timer = window.setTimeout(
        () => {
          memoryTimers.current.delete(timer);

          if (generation !== memoryGeneration.current) {
            return;
          }

          if (isMatch) {
            setMatched((current) => {
              const additions = next.filter((item) => !current.includes(item));
              return additions.length ? [...current, ...additions] : current;
            });
          }

          setFlipped([]);
        },
        isMatch ? 450 : 850,
      );

      memoryTimers.current.add(timer);
    }
  };

  const generateSurprise = () => {
    setSurprise((current) => pickDifferent(surprises, current));
    setSurpriseNonce((current) => current + 1);
  };

  const generateCompliment = () => {
    setCompliment((current) => pickDifferent(compliments, current));
    setComplimentNonce((current) => current + 1);
  };

  const finishMission = (id) => {
    const nextCompleted = completed.includes(id)
      ? completed
      : [...completed, id];
    const upcoming = MISSIONS.find(
      (mission) => !nextCompleted.includes(mission.id),
    );

    setNotice({
      message: upcoming
        ? `Mission complete. Up next: ${upcoming.title}.`
        : "All missions cleared. Your certificate is ready.",
    });
    done(id);
    goBack();
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar">
        <a
          className="brand"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            goBack();
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            🦇
          </span>
          <span>
            SHASTI<span className="pink">.EXE</span>
          </span>
        </a>
        <span className="top-status">
          <span className="status-dot" aria-hidden="true" /> SYSTEM ONLINE
        </span>
      </header>

      {!started ? (
        <section className="hero panel" key="hero">
          <div className="eyebrow">
            <span className="pulse" aria-hidden="true" /> UNOFFICIAL EMERGENCY
            BROADCAST
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-a">✦</div>
            <div className="orbit orbit-b">♡</div>
            <div className="hero-emoji">🧸</div>
            <div className="mini-sticker sticker-a">BATMAN APPROVED</div>
            <div className="mini-sticker sticker-b">100% NONSENSE</div>
          </div>
          <p className="kicker">CONFIDENTIAL PATIENT FILE / #SH-001</p>
          <h1>
            Operation:
            <br />
            <span>Stop Being</span>
            <br />
            So Dramatic.
          </h1>
          <p className="hero-copy">
            A very serious, definitely certified recovery system has been
            activated for <strong>Shasti</strong>.
          </p>
          <div className="alert-card">
            <span aria-hidden="true">🚨</span>
            <div>
              <strong>WARNING: EXTREME SASS DETECTED</strong>
              <small>
                Patient is reportedly refusing to admit that this is cute.
              </small>
            </div>
          </div>
          <button
            type="button"
            className="primary-btn"
            onClick={() =>
              setProgress((current) => ({ ...current, started: true }))
            }
          >
            Enter the chaos <ArrowRight size={18} />
          </button>
          <p className="micro-note">
            A gift from Batman. No capes were harmed.
          </p>
        </section>
      ) : active ? (
        <section
          className="mission-view panel"
          key={active}
          aria-label={activeMission?.title}
          tabIndex={-1}
          ref={missionViewRef}
        >
          <button type="button" className="back-btn" onClick={goBack}>
            ← Back to mission control
          </button>

          {active === "quiz" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🧠
              </div>
              <p className="kicker">MISSION 01 / PERSONALITY SCAN</p>
              <h2>What kind of chaos are you?</h2>
              <p className="muted">
                Choose the option that feels most like your operating system.
              </p>
              <div className="choice-list">
                {[
                  "I roast people as a love language.",
                  "I disappear into my own mysterious universe.",
                  "I pretend I don't care. Oscar-worthy performance.",
                  "I bring chaos, snacks and questionable decisions.",
                ].map((choice, index) => (
                  <button
                    type="button"
                    className={`choice ${
                      quizChoice === String(index) ? "selected" : ""
                    }`}
                    key={choice}
                    aria-pressed={quizChoice === String(index)}
                    onClick={() => setQuizChoice(String(index))}
                  >
                    {choice}
                    <span aria-hidden="true">
                      {["😈", "🌙", "🫣", "🍿"][index]}
                    </span>
                  </button>
                ))}
              </div>
              {quizChoice !== "" && (
                <ResultCard key={quizChoice}>
                  <span className="result-label">
                    OFFICIAL UNOFFICIAL RESULT
                  </span>
                  <h3>{quizResults[Number(quizChoice)][0]}</h3>
                  <p>{quizResults[Number(quizChoice)][1]}</p>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("quiz")}
                  >
                    Accept my diagnosis <Check size={16} />
                  </button>
                </ResultCard>
              )}
            </>
          )}

          {active === "hidden" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🔐
              </div>
              <p className="kicker">MISSION 02 / CLASSIFIED</p>
              <h2>There is a message hiding here.</h2>
              <p className="muted">
                Tap the suspicious objects. Batman has terrible hiding skills.
              </p>
              <div className="hidden-grid">
                {["🦇", "🍓", "⭐", "🧸", "🌙", "💌", "🐧", "🎀", "🔒"].map(
                  (value, index) => (
                    <button
                      type="button"
                      key={index}
                      className="hidden-tile"
                      aria-label={`Object ${index + 1}: ${value}`}
                      onClick={() => {
                        if (index === 5) {
                          setHiddenFound(true);
                          setHiddenFeedback("");
                        } else {
                          setHiddenFeedback("Not quite — keep looking.");
                        }
                      }}
                    >
                      {value}
                    </button>
                  ),
                )}
              </div>
              {hiddenFound ? (
                <ResultCard>
                  <h3>YOU FOUND IT 💌</h3>
                  <p>
                    Plot twist: someone thinks you're pretty wonderful. Yes,
                    it's Batman. Don't make it weird.
                  </p>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("hidden")}
                  >
                    Mission complete <Check size={16} />
                  </button>
                </ResultCard>
              ) : (
                <p className="hint" aria-live="polite">
                  {hiddenFeedback || "Psst... the envelope looks suspicious."}
                </p>
              )}
            </>
          )}

          {active === "mind" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🔮
              </div>
              <p className="kicker">MISSION 03 / MIND READING</p>
              <h2>I'm thinking of something.</h2>
              <p className="muted">
                You have one chance to prove you have access to Batman's
                extremely classified brain.
              </p>
              <div className="choice-list">
                {[
                  "You owe me snacks 🍟",
                  "I'm secretly hilarious 😎",
                  "You are my favourite notification 💗",
                  "All of the above, obviously 🦇",
                ].map((choice, index) => (
                  <button
                    type="button"
                    className={`choice ${
                      mindChoice === String(index) ? "selected" : ""
                    }`}
                    key={choice}
                    aria-pressed={mindChoice === String(index)}
                    onClick={() => setMindChoice(String(index))}
                  >
                    {choice}
                  </button>
                ))}
              </div>
              {mindChoice !== "" && (
                <ResultCard key={mindChoice}>
                  <h3>
                    {mindChoice === "3"
                      ? "HOW DID YOU KNOW?"
                      : "INCORRECT. BUT ACCEPTABLE."}
                  </h3>
                  <p>
                    {mindChoice === "3"
                      ? "Suspicious. You may be the actual Batman."
                      : "The correct answer was: all of the above. Please update your mind-reading software."}
                  </p>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("mind")}
                  >
                    I accept my fate <Check size={16} />
                  </button>
                </ResultCard>
              )}
            </>
          )}

          {active === "treatment" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🩺
              </div>
              <p className="kicker">MISSION 04 / TOTALLY FAKE CLINIC</p>
              <h2>Select your highly unofficial treatment.</h2>
              <p className="muted">
                These are jokes, not medical advice. Real recovery comes first.
              </p>
              <div className="treatment-grid">
                {treatmentOptions.map((option, index) => (
                  <button
                    type="button"
                    key={option[1]}
                    className={`treatment ${
                      treatment === index ? "selected" : ""
                    }`}
                    aria-pressed={treatment === index}
                    onClick={() => setTreatment(index)}
                  >
                    <span aria-hidden="true">{option[0]}</span>
                    <strong>{option[1]}</strong>
                    <small>{option[2]}</small>
                  </button>
                ))}
              </div>
              {treatment >= 0 && (
                <ResultCard key={treatment}>
                  <h3>ORDER CONFIRMED</h3>
                  <p>{treatmentOptions[treatment][2]}</p>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("treatment")}
                  >
                    Prescribe nonsense <Check size={16} />
                  </button>
                </ResultCard>
              )}
            </>
          )}

          {active === "memory" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🃏
              </div>
              <p className="kicker">MISSION 05 / MEMORY TEST</p>
              <h2>Match the tiny chaos.</h2>
              <p className="muted">
                Find all six pairs. You can also abandon this mission and go
                rest. No one is grading you.
              </p>
              <div className="memory-grid">
                {deck.map((value, index) => {
                  const isMatched = matched.includes(index);
                  const isRevealed = flipped.includes(index) || isMatched;
                  return (
                    <button
                      type="button"
                      key={index}
                      className={`memory-card ${isRevealed ? "revealed" : ""} ${
                        isMatched ? "matched" : ""
                      }`}
                      aria-pressed={isRevealed}
                      aria-label={`Card ${index + 1}, ${
                        isRevealed ? value : "face down"
                      }`}
                      onClick={() => flipCard(index)}
                    >
                      {isRevealed ? value : "?"}
                    </button>
                  );
                })}
              </div>
              <div className="memory-footer">
                <span>{matched.length / 2} / 6 pairs found</span>
                <button
                  type="button"
                  className="text-btn"
                  onClick={resetMemory}
                >
                  <RefreshCw size={14} /> Reset
                </button>
              </div>
              {matched.length === 12 && (
                <ResultCard>
                  <h3>MEMORY UNLOCKED 🏆</h3>
                  <p>Your brain cells have successfully clocked in.</p>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("memory")}
                  >
                    Collect my medal <Check size={16} />
                  </button>
                </ResultCard>
              )}
            </>
          )}

          {active === "surprise" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                🎁
              </div>
              <p className="kicker">MISSION 06 / MYSTERY BOX</p>
              <h2>Tap for a random surprise.</h2>
              <p className="muted">
                The contents have passed absolutely zero quality checks.
              </p>
              <button
                type="button"
                className="surprise-box"
                onClick={generateSurprise}
              >
                <span aria-hidden="true">🎁</span>
                <strong>DO NOT SHAKE</strong>
                <small>Actually, shake it.</small>
              </button>
              {surprise && (
                <ResultCard key={surpriseNonce}>
                  <p className="surprise-text">{surprise}</p>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={generateSurprise}
                  >
                    Another one <RefreshCw size={15} />
                  </button>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => finishMission("surprise")}
                  >
                    Mission complete <Check size={16} />
                  </button>
                </ResultCard>
              )}
            </>
          )}

          {active === "compliment" && (
            <>
              <div className="mission-icon" aria-hidden="true">
                💗
              </div>
              <p className="kicker">MISSION 07 / COMPLIMENT MACHINE</p>
              <h2>Compliments. Against your will.</h2>
              <p className="muted">
                Warning: machine may malfunction due to excessive appreciation.
              </p>
              <div className="compliment-machine">
                <div
                  key={complimentNonce}
                  className="machine-screen"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {compliment || "PRESS THE BUTTON. DON'T BE SHY."}
                </div>
                <button
                  type="button"
                  className="heart-button"
                  onClick={generateCompliment}
                >
                  <Heart fill="currentColor" /> GENERATE
                </button>
              </div>
              {compliment && (
                <button
                  type="button"
                  className="primary-btn small"
                  onClick={() => finishMission("compliment")}
                >
                  Fine, I accept <Check size={16} />
                </button>
              )}
            </>
          )}
        </section>
      ) : (
        <section className="dashboard" key="dashboard">
          <div className="welcome panel">
            <div>
              <p className="kicker">PATIENT DASHBOARD / SH-001</p>
              <h1 ref={dashboardHeadingRef} tabIndex={-1}>
                Welcome back,
                <br />
                <span>Shasti.</span>
              </h1>
              <p className="muted">
                Your mission control is ready. Proceed at your own pace, your
                majesty.
              </p>
            </div>
            <div className="welcome-sticker" aria-hidden="true">
              🧸<small>VIP PATIENT</small>
            </div>
          </div>
          <div className="progress-panel panel">
            <div className="progress-head">
              <strong>CHAOS COMPLETION</strong>
              <span>
                {completed.length} / {MISSIONS.length}
              </span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Chaos completion"
              aria-valuemin={0}
              aria-valuemax={MISSIONS.length}
              aria-valuenow={completed.length}
              aria-valuetext={`${completed.length} of ${MISSIONS.length} missions complete`}
            >
              <div
                className="progress-fill"
                style={{
                  width: `${(completed.length / MISSIONS.length) * 100}%`,
                }}
              />
            </div>
            <small>Zero pressure. Rest is also a valid achievement.</small>
          </div>
          {nextMission && (
            <button
              type="button"
              className="continue-btn"
              aria-label={`Up next: ${nextMission.title}`}
              onClick={() => openMission(nextMission.id)}
            >
              <span className="continue-label">UP NEXT</span>
              <span className="continue-copy">
                <strong>{nextMission.title}</strong>
                <small>{nextMission.subtitle}</small>
              </span>
              <ArrowRight size={18} />
            </button>
          )}
          <div className="section-heading">
            <div>
              <p className="kicker">YOUR ASSIGNMENTS</p>
              <h2>Choose your chaos.</h2>
            </div>
            <span className="tiny-stamp">BATMAN'S LIST</span>
          </div>
          <div className="mission-list">
            {MISSIONS.map((mission, index) => {
              const Icon = mission.icon;
              const isDone = completed.includes(mission.id);
              return (
                <button
                  type="button"
                  className={`mission-card ${isDone ? "is-done" : ""}`}
                  aria-label={`${mission.tag} ${mission.title}${
                    isDone ? ", completed" : ""
                  }`}
                  key={mission.id}
                  style={{ "--mission-index": index }}
                  onClick={() => openMission(mission.id)}
                >
                  <span className="mission-number">{mission.tag}</span>
                  <span className="mission-symbol" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="mission-copy">
                    <strong>{mission.title}</strong>
                    <small>{mission.subtitle}</small>
                  </span>
                  <span className="mission-check" aria-hidden="true">
                    {isDone ? <Check size={18} /> : <ArrowRight size={18} />}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="rest-banner"
            onClick={() => setRevealOpen(true)}
          >
            <Moon size={19} />
            <span>
              <strong>I'm tired. Let me rest.</strong>
              <small>
                Skip the missions and go straight to the final surprise.
              </small>
            </span>
            <ArrowRight size={18} />
          </button>
          {allComplete && (
            <div className="all-done panel">
              <PartyPopper />
              <div>
                <strong>ALL MISSIONS CLEARED.</strong>
                <small>
                  You have officially defeated boredom. Batman is proud.
                </small>
              </div>
            </div>
          )}
          <button
            type="button"
            className={`final-btn ${allComplete ? "final-ready" : ""}`}
            onClick={() => setRevealOpen(true)}
          >
            {allComplete ? "Open your certificate" : "Open the final surprise"}{" "}
            <Heart size={17} />
          </button>
        </section>
      )}

      {revealOpen && <FinalReveal onClose={() => setRevealOpen(false)} />}
      <footer className="footer">
        <span>🦇 BUILT WITH QUESTIONABLE SCIENCE & AFFECTION</span>
        <span>FROM BATMAN, WITH CHAOS.</span>
      </footer>
      {notice && (
        <div className="toast">
          <span className="toast-icon" aria-hidden="true">
            <Check size={16} />
          </span>
          <span className="toast-message" role="status" aria-atomic="true">
            {notice.message}
          </span>
          <button
            type="button"
            className="toast-close"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      )}
    </main>
  );
}
