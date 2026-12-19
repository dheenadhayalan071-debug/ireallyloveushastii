import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import MeetingCountdown from "./MeetingCountdown.jsx";

afterEach(() => {
  vi.useRealTimers();
});

describe("MeetingCountdown", () => {
  it("calculates the remaining time in IST", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-18T12:00:00Z"));
    render(<MeetingCountdown />);

    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      "2 days, 15 hours, 45 minutes, 0 seconds remaining",
    );
    expect(screen.getByText(/21 DECEMBER 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/9:15 AM IST/)).toBeInTheDocument();
  });

  it("updates every second and stops at the meeting time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-21T03:44:59Z"));
    render(<MeetingCountdown />);

    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      "0 days, 0 hours, 0 minutes, 1 second remaining",
    );

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole("status")).toHaveTextContent(
      /meeting time has arrived/i,
    );
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
  });

  it("shows a completion message at the meeting time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-21T03:45:00Z"));
    render(<MeetingCountdown />);

    expect(screen.getByRole("status")).toHaveTextContent(
      /meeting time has arrived/i,
    );
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
  });
});
