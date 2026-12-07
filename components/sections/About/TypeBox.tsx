"use client";

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { animationControls } from "@/constants";
import styles from "./TypeBox.module.css";

type Props = {
  active: boolean;
  data: string[];
  speed?: number; // ms per char
  linePause?: number; // ms between lines
  minHeight?: number; // px
  initialIdle?: number;
};

const DESKTOP_MAX_LINES = 8;
const TABLET_MAX_LINES = 6;
const MOBILE_MAX_LINES = 5;
const MOBILE_BREAKPOINT_PX = 768;
const TABLET_BREAKPOINT_PX = 1550;

const trimToLines = (s: string, max: number) => {
  const parts = s.split("\n");
  const kept = parts.slice(Math.max(0, parts.length - max));
  return kept.join("\n");
};

export default function TypeBox({
  active,
  data,
  speed = animationControls.about.typeBox.LETTER_DELAY_MS,
  linePause = animationControls.about.typeBox.LINE_PAUSE_MS,
  minHeight = 15,
  initialIdle = animationControls.about.typeBox.INITIAL_IDLE_MS,
}: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const textRef = useRef("");
  const [maxLines, setMaxLines] = useState(DESKTOP_MAX_LINES);

  const typeboxWidthCh = useMemo(() => {
    const longestRaw = Math.max(0, ...data.map((line) => line.length));
    return Math.max(24, longestRaw + 3);
  }, [data]);

  // live text & cursor
  const [text, setText] = useState("");
  const [cursorOn, setCursorOn] = useState(true);

  // remembers the highest height ever used so we never shrink
  const lastHeightRef = useRef<number>(minHeight);

  // set height (monotonic) and scroll if overflowing
  const applyHeight = useCallback(() => {
    const box = boxRef.current;
    const inner = linesRef.current;
    if (!box || !inner) return;

    const boxCS = getComputedStyle(box);
    const innerCS = getComputedStyle(inner);
    const padY =
      parseFloat(boxCS.paddingTop) + parseFloat(boxCS.paddingBottom);
    const borderY =
      parseFloat(boxCS.borderTopWidth) + parseFloat(boxCS.borderBottomWidth);
    const lineHeight =
      parseFloat(innerCS.lineHeight) ||
      (parseFloat(innerCS.fontSize) || 16) * 1.35;

    const content = inner.scrollHeight + padY + borderY;
    const cap = Math.max(minHeight, lineHeight * maxLines + padY + borderY);

    // desired height = min(content, cap), but never less than we've already grown to
    const desired = Math.max(lastHeightRef.current, Math.min(content, cap));
    lastHeightRef.current = desired;

    box.style.height = `${desired}px`;
    box.style.top = "";
    box.style.marginBottom = "";

    // if content exceeds our cap, keep newest text visible
    if (content > cap) {
      box.scrollTop = box.scrollHeight;
    }
  }, [maxLines, minHeight]);

  // observe content size; apply height after paint
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    applyHeight();

    const inner = linesRef.current;

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        applyHeight();
      });
    });

    if (inner) ro.observe(inner);
    ro.observe(document.documentElement); // handle viewport resize

    const onResize = () => requestAnimationFrame(applyHeight);
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [applyHeight]);

  // cursor blink
  useEffect(() => {
    const id = setInterval(
      () => setCursorOn((v) => !v),
      animationControls.about.typeBox.CURSOR_BLINK_MS,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    textRef.current = text;
  }, [text]);

  useEffect(() => {
    const updateViewport = () => {
      const currentWidth = window.innerWidth;
      setMaxLines(
        currentWidth <= MOBILE_BREAKPOINT_PX
          ? MOBILE_MAX_LINES
          : currentWidth <= TABLET_BREAKPOINT_PX
            ? TABLET_MAX_LINES
            : DESKTOP_MAX_LINES,
      );
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    setText((current) => trimToLines(current, maxLines));
  }, [maxLines]);

  // typewriter loop (kept simple; height is handled by observers)
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const recentLines: string[] = [];
    const RECENT_WINDOW = 8;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const pickRandomLine = () => {
      const candidates = data.filter((line) => !recentLines.includes(line));
      const pool = candidates.length > 0 ? candidates : data;
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const typeOneLine = async (raw: string) => {
      const line = `> ${raw};`;
      const lineWithPrefix = textRef.current ? `\n${line}` : line;

      if (prefersReduced) {
        setText((t) => trimToLines(t ? `${t}\n${line}` : line, maxLines));
        requestAnimationFrame(applyHeight);
        await wait(animationControls.about.typeBox.REDUCED_MOTION_LINE_PAUSE_MS);
        return;
      }

      for (let i = 0; i < lineWithPrefix.length && !cancelled; i++) {
        setText((t) => trimToLines(t + lineWithPrefix[i], maxLines));
        requestAnimationFrame(applyHeight);
        await wait(speed);
      }
      await wait(linePause);
    };

    (async () => {
      // idle first
      await wait(initialIdle);
      if (cancelled) return;

      while (!cancelled) {
        const nextLine = pickRandomLine();
        await typeOneLine(nextLine);
        recentLines.push(nextLine);
        if (recentLines.length > RECENT_WINDOW) {
          recentLines.shift();
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [active, data, speed, linePause, initialIdle, applyHeight, maxLines]);

  const boxStyle = useMemo(
    () =>
      ({
        "--typebox-width-ch": `${typeboxWidthCh}`,
        "--typebox-height-transition": `${animationControls.about.typeBox.HEIGHT_TRANSITION_MS}ms`,
      }) as CSSProperties,
    [typeboxWidthCh],
  );

  return (
    <div
      ref={boxRef}
      className={`about-fade-animation ${styles.bioSkillsTypeboxContainer}`}
      tabIndex={-1}
      aria-hidden="true"
      style={boxStyle}
    >
      <div ref={linesRef} className={styles.lines}>
        {text}
        <span
          className={styles.cursor}
          aria-hidden="true"
          style={{ opacity: cursorOn ? 1 : 0 }}
        />
      </div>
    </div>
  );
}
