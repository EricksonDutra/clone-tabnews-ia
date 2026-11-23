"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });
const colors = ["#ef6a42", "#edb94d", "#8eaa85", "#283d35"];
const style = { position: "fixed", pointerEvents: "none", zIndex: 10 };

export default function Celebration() {
  const [size, setSize] = useState(null);
  const [active, setActive] = useState(true);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer;
    let cleanupTimer;
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    const start = () => {
      updateSize();
      window.addEventListener("resize", updateSize);
      timer = window.setTimeout(() => setActive(false), 5000);
      cleanupTimer = window.setTimeout(() => {
        window.removeEventListener("resize", updateSize);
        setFinished(true);
      }, 10000);
    };
    const supportsIdleCallback =
      typeof window.requestIdleCallback === "function";
    const scheduledStart = supportsIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1000 })
      : window.setTimeout(start, 200);

    return () => {
      if (supportsIdleCallback) window.cancelIdleCallback(scheduledStart);
      else window.clearTimeout(scheduledStart);
      window.removeEventListener("resize", updateSize);
      window.clearTimeout(timer);
      window.clearTimeout(cleanupTimer);
    };
  }, []);

  return (
    size &&
    !finished && (
      <Confetti
        {...size}
        recycle={false}
        frameRate={30}
        numberOfPieces={active ? 160 : 0}
        colors={colors}
        style={style}
      />
    )
  );
}
