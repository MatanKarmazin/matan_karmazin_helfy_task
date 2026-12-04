import React, { useEffect, useRef, useState } from 'react';
import TaskItem from './TaskItem.jsx';

const wrap = (index, length) => ((index % length) + length) % length;
const ANIMATION_MS = 320;

function Carousel({ tasks, busy, ...actions }) {
  const [position, setPosition] = useState({ index: 0, direction: 0 });
  const [playing, setPlaying] = useState(false);
  const swipeStart = useRef(null);
  const length = tasks.length;
  const { index, direction } = position;
  const moving = direction !== 0;

  function move(step) {
    if (length < 2 || busy) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPosition(previous => previous.direction ? previous : reduced
      ? { index: wrap(previous.index + step, length), direction: 0 }
      : { ...previous, direction: step });
  }

  // Once the animated neighbor is in view, snap the track to its neutral
  // position with that same task in the center. Only three cards are mounted.
  function finish() {
    setPosition(previous => previous.direction
      ? { index: wrap(previous.index + previous.direction, length), direction: 0 }
      : previous);
  }

  useEffect(() => {
    if (!moving) return;
    // Fallback when transitionend is suppressed by the browser.
    const timeout = window.setTimeout(() => {
      setPosition(previous => previous.direction
        ? { index: wrap(previous.index + previous.direction, length), direction: 0 }
        : previous);
    }, ANIMATION_MS + 100);
    return () => window.clearTimeout(timeout);
  }, [moving, length]);

  useEffect(() => {
    if (!playing || busy || length < 2 || moving) return;
    const timer = window.setTimeout(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPosition(previous => previous.direction ? previous : reduced
        ? { index: wrap(previous.index + 1, length), direction: 0 }
        : { ...previous, direction: 1 });
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [playing, busy, length, moving, index]);

  const item = task => <TaskItem task={task} busy={busy || moving} {...actions} />;
  const go = step => { setPlaying(false); move(step); };

  return (
    <section className="panel carousel" aria-label="Task carousel" aria-roledescription="carousel"
      onFocusCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPlaying(false); }}
      onMouseEnter={() => setPlaying(false)}>
      <div className="carousel-heading">
        <h2>Your tasks</h2>
        <span className="muted" aria-live={playing ? 'off' : 'polite'}>{index + 1} of {length}</span>
      </div>
      <div className="viewport" onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }} onTouchStart={e => { swipeStart.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={e => {
          if (!swipeStart.current) return;
          const [x, y] = swipeStart.current;
          swipeStart.current = null;
          const dx = e.changedTouches[0].clientX - x;
          const dy = e.changedTouches[0].clientY - y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        }} onTouchCancel={() => { swipeStart.current = null; }}>
        {length === 1 ? item(tasks[0]) : (
          <div className={`track ${direction === 1 ? 'next' : direction === -1 ? 'previous' : ''}`}
            onTransitionEnd={e => { if (e.target === e.currentTarget && e.propertyName === 'transform') finish(); }}>
            {[-1, 0, 1].map(offset => (
              <div className="slide" key={offset} aria-hidden={offset !== 0} inert={offset !== 0 ? true : undefined}>
                {item(tasks[wrap(index + offset, length)])}
              </div>
            ))}
          </div>
        )}
      </div>
      {length > 1 && <div className="carousel-controls">
        <button onClick={() => go(-1)} disabled={moving || busy} aria-label="Previous task">← Previous</button>
        <button onClick={() => setPlaying(value => !value)} aria-pressed={playing} disabled={busy}>
          {playing ? 'Pause' : 'Auto-play'}
        </button>
        <button onClick={() => go(1)} disabled={moving || busy} aria-label="Next task">Next →</button>
      </div>}
    </section>
  );
}

export default function TaskList({ tasks, ...props }) {
  if (!tasks.length) return (
    <section className="panel empty"><h2>No tasks to display</h2>
      <p className="muted">Create a task or change the selected filter.</p></section>
  );
  // Reset the carousel safely when filtering, creating or deleting changes its membership.
  return <Carousel key={tasks.map(task => task.id).join(',')} tasks={tasks} {...props} />;
}
