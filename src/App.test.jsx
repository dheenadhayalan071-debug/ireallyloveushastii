import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

const STORAGE_KEY = "shasti-recovery-protocol:v1";

beforeEach(() => {
  window.localStorage.clear();
});

describe("recovery protocol", () => {
  it("persists progress and does not duplicate completed missions", async () => {
    const user = userEvent.setup();
    const firstRender = render(<App />);

    await user.click(screen.getByRole("button", { name: /enter the chaos/i }));
    await user.click(screen.getByRole("button", { name: /up next/i }));
    await user.click(screen.getByRole("button", { name: /i roast people/i }));
    await user.click(
      screen.getByRole("button", { name: /accept my diagnosis/i }),
    );

    expect(screen.getByText("1 / 7")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Mission complete. Up next: Classified message.",
    );
    await waitFor(() => {
      expect(
        JSON.parse(window.localStorage.getItem(STORAGE_KEY)),
      ).toMatchObject({ started: true, completed: ["quiz"] });
    });

    firstRender.unmount();
    render(<App />);
    expect(screen.getByText("1 / 7")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /01 personality scan/i }),
    );
    await user.click(screen.getByRole("button", { name: /i roast people/i }));
    await user.click(
      screen.getByRole("button", { name: /accept my diagnosis/i }),
    );

    expect(screen.getByText("1 / 7")).toBeInTheDocument();
    expect(
      JSON.parse(window.localStorage.getItem(STORAGE_KEY)).completed,
    ).toEqual(["quiz"]);
  });

  it("gives feedback while finding the classified message", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /enter the chaos/i }));
    await user.click(
      screen.getByRole("button", { name: /02 classified message/i }),
    );
    await user.click(screen.getByRole("button", { name: /object 1:/i }));
    expect(screen.getByText(/not quite/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /object 6:/i }));
    expect(screen.getByText(/you found it/i)).toBeInTheDocument();
  });

  it("cancels stale memory callbacks after Reset", () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /enter the chaos/i }));
    fireEvent.click(screen.getByRole("button", { name: /tiny memory game/i }));

    const cards = screen.getAllByRole("button", {
      name: /^Card \d+, face down$/,
    });
    expect(cards).toHaveLength(12);

    fireEvent.click(cards[0]);
    fireEvent.click(cards[1]);
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));
    fireEvent.click(screen.getByRole("button", { name: "Card 1, face down" }));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText("0 / 6 pairs found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Card 1,/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("closes the reveal with Escape and restores focus", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /enter the chaos/i }));
    const trigger = screen.getByRole("button", {
      name: /open the final surprise/i,
    });
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: /officially/i });
    expect(dialog).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("reveals the bat-signal surprise and shows the meeting countdown", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /enter the chaos/i }));
    await user.click(
      screen.getByRole("button", { name: /open the final surprise/i }),
    );

    expect(screen.getByText(/21 DECEMBER 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/9:15 AM IST/)).toBeInTheDocument();
    expect(screen.getByRole("timer")).toBeInTheDocument();
    expect(document.querySelector("audio")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /turn on the bat-signal/i }),
    );
    expect(screen.getByText(/favourite notification/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /turn on the bat-signal/i }),
    ).not.toBeInTheDocument();
  });
});
