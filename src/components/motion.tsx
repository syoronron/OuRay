"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** 画面に入ったら data-visible="true" にする（.reveal と組み合わせて、ふわっと出す） */
function useVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-visible={visible} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** 1文字ずつ浮かび上がる文字（読み上げは文全体で1回） */
export function KineticText({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden className="kinetic-char" style={{ "--i": i, "--start": `${start}ms` } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** 画面に入ったら 0 から数え上がる数字。動きを減らす設定なら最初から最後の数 */
export function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const { ref, visible } = useVisible<HTMLSpanElement>();
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const startAt = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startAt) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, to, duration]);
  return (
    <span ref={ref} className="num">
      {value}
    </span>
  );
}

/** パレット枠のマスが、画面に入ったら順に埋まる（data-visible を子の .slot-fill が使う） */
export function SlotRow({ total, filled, tone }: { total: number; filled: number; tone: "full" | "return" }) {
  const { ref, visible } = useVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-visible={visible} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }} aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="relative aspect-square overflow-hidden rounded-[8px] bg-md-surface-container-high">
          {i < filled && (
            <span
              className={`slot-fill absolute inset-0 ${tone === "full" ? "bg-navy" : "bg-md-primary"}`}
              style={{ "--i": i } as CSSProperties}
            />
          )}
        </span>
      ))}
    </div>
  );
}

/** 一定の間隔で入れ替わる言葉 */
export function WordCycle({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom" aria-live="off">
      {/* 一番長い言葉で幅を確保しておく（入れ替わっても文がずれない） */}
      <span className="invisible col-start-1 row-start-1">{words.reduce((a, b) => (a.length >= b.length ? a : b))}</span>
      <span key={index} className="word-cycle col-start-1 row-start-1" style={{ "--cycle": `${interval}ms` } as CSSProperties}>
        {words[index]}
      </span>
    </span>
  );
}
