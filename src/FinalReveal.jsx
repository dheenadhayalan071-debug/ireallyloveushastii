import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Heart, Zap } from "lucide-react";
import MeetingCountdown from "./MeetingCountdown.jsx";

function BatSignalSurprise() {
  const [revealed, setRevealed] = useState(false);

  const revealSignal = () => setRevealed(true);

  return (
    <div className={`bat-signal-card ${revealed ? "is-revealed" : ""}`}>
      <div className="bat-signal-heading">
        <span className="bat-signal-icon" aria-hidden="true">
          <Zap size={22} />
        </span>
        <div>
          <strong>{revealed ? "SIGNAL RECEIVED" : "ONE LAST SURPRISE"}</strong>
          <small>
            {revealed
              ? "A little something from Batman."
              : "No headphones required. Just tap the signal."}
          </small>
        </div>
      </div>
      {revealed ? (
        <p className="bat-signal-secret" role="status">
          <span aria-hidden="true">P.S.</span> You are my favourite
          notification. Always. 🦇
        </p>
      ) : (
        <button type="button" className="signal-button" onClick={revealSignal}>
          Turn on the bat-signal <Zap size={16} />
        </button>
      )}
    </div>
  );
}

export default function FinalReveal({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const root = document.getElementById("root");
    const wasInert = root?.inert ?? false;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;

    if (root) {
      root.inert = true;
    }
    document.body.style.overflow = "hidden";
    dialog?.focus();

    const getFocusableElements = () => {
      if (!dialog) return [];
      return Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true",
      );
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusableElements = getFocusableElements();
      if (!focusableElements.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (
        event.shiftKey &&
        (activeElement === firstElement || activeElement === dialog)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      } else if (!dialog.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = wasInert;
      if (
        previouslyFocused &&
        previouslyFocused.isConnected &&
        typeof previouslyFocused.focus === "function"
      ) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="final-modal panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="final-reveal-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close the classified file"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="certificate">
          <div className="cert-seal" aria-hidden="true">
            ✦
          </div>
          <p className="kicker">GOTHAM HEALTH DEPARTMENT / TOTALLY FAKE</p>
          <h2 id="final-reveal-title">
            Officially
            <br />
            <span>Too Awesome</span>
            <br />
            To Be Ordinary.
          </h2>
          <p>
            This certificate is awarded to <strong>SHASTI</strong> for
            outstanding achievements in sarcasm, surprise attacks and being
            impossible to ignore.
          </p>
          <div className="cert-sign">SIGNED: BATMAN 🦇</div>
        </div>
        <div className="letter-block">
          <p className="kicker">A MESSAGE FROM BATMAN</p>
          <h3>Okay, jokes aside.</h3>
          <p>
            I know we haven't known each other for very long, but I'm genuinely
            glad you came into my life. You make ordinary days more interesting,
            and I like the way you are — including the sarcasm, the roasting and
            the professional-level pretending that you don't care.
          </p>
          <p>
            I wish I could be there right now, but until then, consider this a
            tiny reminder that someone is thinking about you and rooting for
            you. Take your time, rest properly and don't feel like you have to
            entertain anyone.
          </p>
          <p className="letter-sign">— Batman 🦇</p>
        </div>
        <MeetingCountdown />
        <BatSignalSurprise />
        <button type="button" className="primary-btn" onClick={onClose}>
          Close the classified file <Heart size={17} />
        </button>
      </section>
    </div>,
    document.body,
  );
}
