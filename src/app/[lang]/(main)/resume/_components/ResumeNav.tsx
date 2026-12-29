"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "cn";

interface ResumeNavProps {
  label: string;
  items: { id: string; label: string }[];
}

const TOP_OFFSET_PX = 128;
const PIN_TIMEOUT_MS = 1000;

function isOnScreen(section: HTMLElement | null) {
  if (!section) return false;
  const { top, bottom } = section.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}

export function ResumeNav({ label, items }: ResumeNavProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pinnedUntil = useRef(0);

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id));
    let frame = 0;

    const sectionAtScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;
      return atBottom
        ? sections.length - 1
        : Math.max(
            0,
            sections.findLastIndex(
              (section) =>
                section && section.getBoundingClientRect().top <= TOP_OFFSET_PX,
            ),
          );
    };
    const update = (now: number) => {
      frame = 0;
      if (now < pinnedUntil.current) {
        pinnedUntil.current = now + PIN_TIMEOUT_MS;
      } else {
        setActiveIndex(sectionAtScroll());
      }
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const releasePin = () => {
      pinnedUntil.current = 0;
      setActiveIndex((current) =>
        isOnScreen(sections[current]) ? current : sectionAtScroll(),
      );
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scrollend", releasePin);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scrollend", releasePin);
      window.cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="relative hidden lg:block">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-full w-px bg-border"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-7 w-px bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateY(${activeIndex * 100}%)` }}
      />
      <ul>
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={item.id} className="h-7">
              <a
                href={`#${item.id}`}
                onClick={(event) => {
                  pinnedUntil.current = event.timeStamp + PIN_TIMEOUT_MS;
                  setActiveIndex(index);
                }}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex h-full items-center pl-4 text-sm transition-colors hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
