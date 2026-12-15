import {
  Children,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type TouchEvent,
} from "react";
import { cn } from "@/lib/utils";

const SWIPE_DISTANCE = 40;
const MAX_VISIBLE_DOTS = 5;
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToScreenSize(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getVisibleCardCount() {
  return window.matchMedia(DESKTOP_QUERY).matches ? 3 : 2;
}

function getServerVisibleCardCount() {
  return 2;
}

export function CardSlider({ children, label }: { children: ReactNode; label: string }) {
  const cards = Children.toArray(children);
  const visibleCards = useSyncExternalStore(
    subscribeToScreenSize,
    getVisibleCardCount,
    getServerVisibleCardCount,
  );
  const [position, setPosition] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const listId = useId();
  const lastPosition = Math.max(0, cards.length - visibleCards);
  const start = Math.min(position, lastPosition);
  const hasNavigation = cards.length > visibleCards;
  const dotCount = Math.min(MAX_VISIBLE_DOTS, lastPosition + 1);
  const firstDot = Math.max(
    0,
    Math.min(start - Math.floor(dotCount / 2), lastPosition + 1 - dotCount),
  );

  function move(direction: -1 | 1) {
    setPosition((current) =>
      Math.max(0, Math.min(lastPosition, Math.min(current, lastPosition) + direction)),
    );
  }

  function finishSwipe(event: TouchEvent<HTMLUListElement>) {
    const origin = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!origin || !end || event.touches.length > 0) return;

    const dx = end.clientX - origin.x;
    const dy = end.clientY - origin.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) <= Math.abs(dy) * 1.2) return;

    // A swipe must not also open the card under the user's finger.
    suppressClickUntil.current = Date.now() + 700;
    move(dx < 0 ? 1 : -1);
  }

  return (
    <div role="region" aria-label={label}>
      <ul
        id={listId}
        className="grid min-w-0 gap-2 sm:gap-4 lg:gap-5"
        style={{
          gridTemplateColumns: `repeat(${visibleCards}, minmax(0, 1fr))`,
          touchAction: "pan-y pinch-zoom",
        }}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current =
            hasNavigation && event.touches.length === 1 && touch
              ? { x: touch.clientX, y: touch.clientY }
              : null;
          suppressClickUntil.current = 0;
        }}
        onTouchMove={(event) => {
          if (event.touches.length !== 1) touchStart.current = null;
        }}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onClickCapture={(event) => {
          if (event.detail !== 0 && Date.now() < suppressClickUntil.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {cards.slice(start, start + visibleCards).map((card, index) => (
          <li
            key={typeof card === "object" && "key" in card ? card.key : start + index}
            aria-posinset={start + index + 1}
            aria-setsize={cards.length}
            className="h-full min-w-0"
          >
            {card}
          </li>
        ))}
      </ul>
      {hasNavigation ? (
        <>
          <div
            role="group"
            aria-label="Izaberi prikaz kartica"
            className="mt-3 flex justify-center"
          >
            {Array.from({ length: dotCount }, (_, offset) => {
              const index = firstDot + offset;
              const distance = Math.abs(index - start);
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Prikaži kartice ${index + 1}–${index + visibleCards}`}
                  aria-controls={listId}
                  aria-current={index === start ? "true" : undefined}
                  className="group/dot flex h-8 w-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setPosition(index)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "rounded-full transition-[width,height,background-color,opacity] duration-200",
                      index === start
                        ? "h-2 w-2 bg-primary"
                        : cn(
                            "bg-muted-foreground opacity-50 group-hover/dot:opacity-80",
                            distance >= 2 ? "h-1 w-1" : "h-1.5 w-1.5",
                          ),
                    )}
                  />
                </button>
              );
            })}
          </div>
          <span role="status" className="sr-only">
            Prikazane kartice {start + 1}–{start + visibleCards} od {cards.length}
          </span>
        </>
      ) : null}
    </div>
  );
}
