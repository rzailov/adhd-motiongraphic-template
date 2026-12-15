import type {CSSProperties} from 'react';
import {interpolate, spring} from 'remotion';

export const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

/** 0→1 linear progress between two frames (clamped). */
export const prog = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], CLAMP);

/** Spring that stays at 0 before `start`. */
export const springAt = (
  frame: number,
  fps: number,
  start: number,
  config: {damping?: number; stiffness?: number; mass?: number; overshootClamping?: boolean} = {},
) =>
  spring({
    frame: Math.max(0, frame - start),
    fps,
    config: {damping: 14, stiffness: 130, mass: 0.7, ...config},
  });

/** Pop-in helper: returns spring value and a style object. */
export const popStyle = (
  frame: number,
  fps: number,
  start: number,
  opts: {
    from?: number;
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
  } = {},
) => {
  const {from = 0.55, ...config} = opts;
  const s = springAt(frame, fps, start, config);
  const visible = frame >= start;
  return {
    s,
    visible,
    style: {
      opacity: visible ? 1 : 0,
      transform: `scale(${from + (1 - from) * s})`,
    } as CSSProperties,
  };
};

/** Gentle continuous float. */
export const float = (frame: number, amplitude = 6, speed = 55, phase = 0) =>
  Math.sin(frame / speed + phase) * amplitude;
