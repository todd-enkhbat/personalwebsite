"use client";

import { useEffect, useRef } from "react";
import { contactMap } from "../data/content";

const channels = [...contactMap.left, ...contactMap.right];
type Point = { x: number; y: number };
type Anchor = Point & { cx: number; cy: number; rx: number; ry: number; right: boolean; row: number };

// Smooth interpolation keeps the strands supple, including at very wide viewports.
function spline(points: Point[]) {
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)], b = points[i];
    const c = points[i + 1], e = points[Math.min(points.length - 1, i + 2)];
    d += `C${b.x + (c.x - a.x) / 6},${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6},${c.y - (e.y - b.y) / 6} ${c.x},${c.y}`;
  }
  return d;
}

export function ContactConnections() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const map = svg?.parentElement;
    const wheel = map?.querySelector<HTMLElement>(".contact-map__emblem");
    if (!svg || !map || !wheel) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 981px)");
    const rows = [...map.querySelectorAll<HTMLElement>(".contact-map__item")];
    const groups = [...svg.querySelectorAll<SVGGElement>("g")];
    const strands = groups.map(group => [...group.querySelectorAll("path")]);
    const tips = groups.map(group => group.querySelector("circle")!);
    const bursts = rows.map(() => -Infinity);
    let anchors: Anchor[] = [];
    let frame = 0, lastFrame = 0, time = 0;
    let visible = true, hovered = -1, focused = -1;

    function measure() {
      svg!.setAttribute("viewBox", `0 0 ${map!.clientWidth} ${map!.clientHeight}`);
      // Screen coordinates must be mapped into SVG units: browser zoom and CSS
      // scaling otherwise leave a visible gap between a strand and its link.
      const matrix = svg!.getScreenCTM()?.inverse();
      if (!matrix) return;
      function local(x: number, y: number) {
        return new DOMPoint(x, y).matrixTransform(matrix);
      }
      const ring = wheel!.getBoundingClientRect();
      const center = local(ring.left + ring.width / 2, ring.top + ring.height / 2);
      const edge = local(ring.right, ring.bottom);
      anchors = rows.map((item, i) => {
        const link = item.querySelector(".contact-channel__link em")!.getBoundingClientRect();
        const right = i >= contactMap.left.length;
        const end = local(right ? link.left : link.right, link.bottom - 2);
        return { x: end.x, y: end.y, cx: center.x, cy: center.y, rx: (edge.x - center.x) * .62, ry: (edge.y - center.y) * .62, right, row: i % contactMap.left.length };
      });
      draw(motion.matches ? 0 : time);
    }

    function draw(seconds: number) {
      anchors.forEach((anchor, i) => {
        const { x, y, cx, cy, rx, ry, right, row } = anchor;
        const phase = i * 1.37;
        const energy = Math.max(hovered === i || focused === i ? 1 : 0, motion.matches ? 0 : Math.exp(-(performance.now() - bursts[i]) / 650));
        groups[i].style.setProperty("--connection-energy", energy.toFixed(3));
        groups[i].dataset.active = String(energy > .1);
        const turn = seconds * Math.PI * 2 / 13;
        const angle = (right ? 0 : Math.PI) + (right ? row - 2 : 2 - row) * .34 + Math.sin(turn + phase) * .13;
        const sx = cx + Math.cos(angle) * rx, sy = cy + Math.sin(angle) * ry;
        const dx = x - sx, dy = y - sy, length = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1.8, Math.max(1, length / 220));
        const paths: string[] = [];
        for (let strand = 0; strand < 2; strand++) {
          const points: Point[] = [];
          for (let step = 0; step <= 24; step++) {
            const u = step / 24;
            const envelope = Math.sin(Math.PI * u) ** 1.2;
            const breathe = 1 + .22 * Math.sin(seconds * .65 + phase);
            const wave = envelope * breathe * reach * (
              Math.sin(u * Math.PI * 2.6 - seconds * .9 + phase + strand * .4) * (11 + energy * 3) +
              Math.sin(u * Math.PI * 5.3 + seconds * .57 + phase) * 4 +
              Math.sin(u * Math.PI - seconds * .31 + phase) * 8
            );
            points.push({ x: sx + dx * u - dy / length * wave, y: sy + dy * (u * u * (3 - 2 * u)) + dx / length * wave });
          }
          // Both ends are exact, even when floating point sine(pi) is nonzero.
          points[0] = { x: sx, y: sy };
          points[24] = { x, y };
          paths.push(spline(points));
        }
        strands[i].forEach((path, n) => path.setAttribute("d", paths[n === 2 ? 1 : 0]));
        const signal = strands[i][3];
        signal.style.strokeDashoffset = String(motion.matches ? 0 : -seconds * (22 + energy * 20) - phase * 12);
        tips[i].setAttribute("cx", String(x));
        tips[i].setAttribute("cy", String(y));
      });
    }

    function animate(now: number) {
      if (now - lastFrame >= 32) { time = now / 1000; draw(time); lastFrame = now; }
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (desktop.matches && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(animate);
      else draw(0);
    }
    function indexFor(target: EventTarget | null) {
      return target instanceof Element ? rows.indexOf(target.closest<HTMLElement>(".contact-map__item")!) : -1;
    }
    function pointer(event: PointerEvent) { hovered = indexFor(event.target); if (motion.matches) draw(0); }
    function leave() { hovered = -1; if (motion.matches) draw(0); }
    function focus(event: FocusEvent) { focused = indexFor(event.target); if (motion.matches) draw(0); }
    function blur(event: FocusEvent) { focused = indexFor(event.relatedTarget); if (motion.matches) draw(0); }
    function activate(event: Event) {
      const i = indexFor(event.target);
      if (i >= 0) { bursts[i] = performance.now(); if (motion.matches) draw(0); }
    }
    function key(event: KeyboardEvent) { if (event.key === "Enter" || event.key === " ") activate(event); }

    const resize = new ResizeObserver(measure);
    [map, wheel, ...rows, ...map.querySelectorAll(".contact-channel__link, .contact-channel__link em")].forEach(node => resize.observe(node));
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    intersection.observe(map);
    map.addEventListener("pointerover", pointer);
    map.addEventListener("pointerleave", leave);
    map.addEventListener("focusin", focus);
    map.addEventListener("focusout", blur);
    map.addEventListener("pointerdown", activate);
    map.addEventListener("keydown", key);
    motion.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    measure();
    sync();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect(); intersection.disconnect();
      map.removeEventListener("pointerover", pointer);
      map.removeEventListener("pointerleave", leave);
      map.removeEventListener("focusin", focus);
      map.removeEventListener("focusout", blur);
      map.removeEventListener("pointerdown", activate);
      map.removeEventListener("keydown", key);
      motion.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <svg ref={svgRef} className="contact-connections" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {channels.map(item => (
        <g key={item.label} className="contact-connections__strand">
          <path className="contact-connections__halo" />
          <path className="contact-connections__thread" />
          <path className="contact-connections__echo" />
          <path className="contact-connections__signal" pathLength="100" />
          <circle className="contact-connections__tip" r="1.5" />
        </g>
      ))}
    </svg>
  );
}
