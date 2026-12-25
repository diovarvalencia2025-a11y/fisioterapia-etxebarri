"use client";

import Atropos from "atropos/react";
import "atropos/css";
import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AtroposShowcaseCardProps {
  children: ReactNode;
  className?: string;
  activeOffset?: number;
}

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function AtroposShowcaseCard({
  children,
  className,
  activeOffset = 22,
}: AtroposShowcaseCardProps) {
  const reduceMotion = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (reduceMotion) {
    return (
      <div className={cn("overflow-hidden rounded-2xl", className)}>
        {children}
      </div>
    );
  }

  return (
    <Atropos
      className={cn("atropos-card block w-full", className)}
      activeOffset={activeOffset}
      rotateXMax={7}
      rotateYMax={7}
      shadowScale={1.03}
      highlight={false}
    >
      {children}
    </Atropos>
  );
}
