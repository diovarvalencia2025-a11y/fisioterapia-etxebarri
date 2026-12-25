"use client";

import { useSyncExternalStore } from "react";

function computeIsOpen(): boolean {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const day = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = hour * 60 + minute;

  const isMonThu = ["Mon", "Tue", "Wed", "Thu"].includes(day);
  const isFri = day === "Fri";
  const morningOpen = mins >= 8 * 60 + 30 && mins < 13 * 60 + 30;
  const afternoonOpen = mins >= 16 * 60 && mins < 20 * 60;

  return (isMonThu && (morningOpen || afternoonOpen)) || (isFri && morningOpen);
}

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

function getSnapshot(): "open" | "closed" {
  return computeIsOpen() ? "open" : "closed";
}

function getServerSnapshot(): "unknown" {
  return "unknown";
}

export function LiveStatusBadge() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (state === "unknown") return null;

  const open = state === "open";
  return (
    <span
      className={
        open
          ? "inline-flex items-center gap-1.5 rounded-full bg-[#e9f5d6] px-3 py-1 text-xs font-semibold text-[#3f6809]"
          : "inline-flex items-center gap-1.5 rounded-full bg-[#f1f3ee] px-3 py-1 text-xs font-semibold text-[#505b53]"
      }
    >
      <span
        className={
          open
            ? "h-2 w-2 rounded-full bg-[#6ea815]"
            : "h-2 w-2 rounded-full bg-[#8c968b]"
        }
        aria-hidden="true"
      />
      {open ? "Abierto ahora" : "Cerrado ahora"}
    </span>
  );
}
