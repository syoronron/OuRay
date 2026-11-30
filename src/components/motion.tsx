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

/**
 * 横棒グラフ。画面に入ったら、棒が左から伸びる（動きを減らす設定なら最初から伸びた状態）。
 * 値はラベルの右に数字で出すので、色だけに頼らずに読める。
 */
export function BarChart({
  rows,
  max,
  unit,
}: {
  rows: { label: string; value: number; accent?: boolean }[];
  max: number;
  unit: string;
}) {
  const { ref, visible } = useVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-visible={visible} className="grid gap-2">
      {rows.map((r, i) => (
        <div key={r.label} className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-2 text-sm">
          <span className="text-gray">{r.label}</span>
          <span className="h-4 bg-white">
            <span
              className={`bar-grow block h-full ${r.accent ? "bg-primary" : "bg-navy"}`}
              style={{ width: `${(r.value / max) * 100}%`, "--i": i } as CSSProperties}
            />
          </span>
          <span className={`num text-right ${r.accent ? "font-bold text-primary" : "font-bold text-navy"}`}>
            {r.value}
            {unit}
          </span>
        </div>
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
