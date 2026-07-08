"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ *
 * 404 — "THE LONG WAY HOME"
 * A playable endless runner. The blue accent cursor is you; the ink
 * monoliths are dead pages (real HTTP codes). Jump them, clock your
 * distance, then take the road back. The accent finally earns a game.
 * ------------------------------------------------------------------ */

const INK = "#0a0a0a";
const PAPER = "#f5f3ee";
const ACCENT = "#0034ff";
const RULE = "rgba(10,10,10,0.14)";

// Dead pages the runner leaps. 418 is a teapot — it stays.
const DEAD_CODES = ["500", "403", "301", "502", "418", "410", "429", "503"];

type Phase = "idle" | "playing" | "over";

interface Obstacle {
  x: number;
  w: number;
  h: number;
  code: string;
  scored: boolean;
}

interface Game {
  raf: number;
  last: number;
  phase: Phase;
  // world scroll — drives the moving ground ticks
  worldX: number;
  speed: number;
  // player
  py: number; // top of player, in px from top
  vy: number;
  grounded: boolean;
  // spawns
  obstacles: Obstacle[];
  nextGap: number; // px of travel until next spawn
  // scoring
  dist: number;
  best: number;
  cleared: number;
  // layout (css px)
  w: number;
  h: number;
}

const GROUND_INSET = 46; // ground line distance from canvas bottom
const P = 24; // player size
const GRAVITY = 2600; // px/s²
const JUMP_V = -880; // px/s
const BASE_SPEED = 360; // px/s
const MAX_SPEED = 760;

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [isTouch, setIsTouch] = useState(false);

  // Keep a live phase ref so the rAF loop reads it without stale closures.
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const groundY = useCallback((h: number) => h - GROUND_INSET, []);

  const resetGame = useCallback((startPlaying: boolean) => {
    const g = gameRef.current;
    if (!g) return;
    g.worldX = 0;
    g.speed = BASE_SPEED;
    g.py = groundY(g.h) - P;
    g.vy = 0;
    g.grounded = true;
    g.obstacles = [];
    g.nextGap = g.w * 0.6;
    g.dist = 0;
    g.cleared = 0;
    g.phase = startPlaying ? "playing" : "idle";
  }, [groundY]);

  const jump = useCallback(() => {
    const g = gameRef.current;
    if (!g) return;
    if (g.phase === "playing" && g.grounded) {
      g.vy = JUMP_V;
      g.grounded = false;
    }
  }, []);

  const start = useCallback(() => {
    resetGame(true);
    setPhase("playing");
    jump(); // launch straight into a hop so it feels alive
  }, [resetGame, jump]);

  // ---- the loop -------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsTouch(window.matchMedia("(pointer: coarse)").matches);

    const stored = Number(
      typeof localStorage !== "undefined"
        ? localStorage.getItem("toph404-best")
        : 0
    );
    const best0 = Number.isFinite(stored) ? stored : 0;
    setBest(best0);

    const g: Game = {
      raf: 0,
      last: 0,
      phase: "idle",
      worldX: 0,
      speed: BASE_SPEED,
      py: 0,
      vy: 0,
      grounded: true,
      obstacles: [],
      nextGap: 0,
      dist: 0,
      best: best0,
      cleared: 0,
      w: 0,
      h: 0,
    };
    gameRef.current = g;

    // Crisp canvas at any DPR.
    const fit = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      g.w = rect.width;
      g.h = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // keep player grounded across resizes
      if (g.grounded) g.py = groundY(g.h) - P;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);

    const spawn = () => {
      const tall = Math.random() < 0.28;
      const h = tall ? 44 + Math.random() * 20 : 26 + Math.random() * 16;
      const w = 16 + Math.random() * 16;
      g.obstacles.push({
        x: g.w + 20,
        w,
        h,
        code: DEAD_CODES[(Math.random() * DEAD_CODES.length) | 0],
        scored: false,
      });
      // Gap shrinks as speed climbs, with jitter — never unfair.
      const speedFrac = (g.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
      const minGap = 260 - speedFrac * 60;
      g.nextGap = minGap + Math.random() * 240;
    };

    const draw = () => {
      const { w, h } = g;
      const gy = groundY(h);
      ctx.clearRect(0, 0, w, h);

      // Moving ground ticks — the spec-sheet ruler, scrolling left.
      ctx.strokeStyle = RULE;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, gy + 0.5);
      ctx.lineTo(w, gy + 0.5);
      ctx.stroke();

      const step = 40;
      const off = g.worldX % step;
      ctx.strokeStyle = "rgba(10,10,10,0.22)";
      ctx.beginPath();
      for (let x = -off; x < w; x += step) {
        ctx.moveTo(x + 0.5, gy + 1);
        ctx.lineTo(x + 0.5, gy + 8);
      }
      ctx.stroke();

      // Obstacles — ink monoliths, dead-code tags floating above.
      ctx.font =
        "500 11px var(--font-plex-mono), ui-monospace, monospace";
      ctx.textAlign = "center";
      for (const o of g.obstacles) {
        ctx.fillStyle = INK;
        ctx.fillRect(o.x, gy - o.h, o.w, o.h);
        ctx.fillStyle = "rgba(10,10,10,0.5)";
        ctx.fillText(o.code, o.x + o.w / 2, gy - o.h - 8);
      }

      // Player — the blue accent, boxed. A tiny shadow tick when airborne.
      const px = 64;
      if (!g.grounded) {
        ctx.fillStyle = RULE;
        ctx.fillRect(px + 3, gy - 2, P - 6, 2);
      }
      ctx.fillStyle = ACCENT;
      ctx.fillRect(px, g.py, P, P);
      // inner paper notch — reads as a cursor, not just a block
      ctx.fillStyle = PAPER;
      ctx.fillRect(px + P - 8, g.py + P - 8, 5, 5);

      // HUD — mono, top-right, in the site's metadata voice.
      ctx.textAlign = "right";
      ctx.fillStyle = INK;
      ctx.font =
        "500 13px var(--font-plex-mono), ui-monospace, monospace";
      const m = String(Math.floor(g.dist)).padStart(5, "0");
      ctx.fillText(`${m} M`, w - 14, 26);
      ctx.fillStyle = "rgba(10,10,10,0.4)";
      ctx.font =
        "400 10px var(--font-plex-mono), ui-monospace, monospace";
      ctx.fillText(`BEST ${String(g.best).padStart(5, "0")}`, w - 14, 42);
    };

    const frame = (t: number) => {
      if (!g.last) g.last = t;
      let dt = (t - g.last) / 1000;
      g.last = t;
      if (dt > 0.05) dt = 0.05; // clamp after tab-away

      if (g.phase === "playing") {
        // difficulty ramp
        g.speed = Math.min(MAX_SPEED, BASE_SPEED + g.dist * 0.35);
        const move = g.speed * dt;
        g.worldX += move;
        g.dist += g.speed * dt * 0.08;

        // physics
        g.vy += GRAVITY * dt;
        g.py += g.vy * dt;
        const floor = gy0(g);
        if (g.py >= floor) {
          g.py = floor;
          g.vy = 0;
          g.grounded = true;
        }

        // spawns
        g.nextGap -= move;
        if (g.nextGap <= 0) spawn();

        // advance + cull + score + collide
        const px = 64;
        const pr = { x: px, y: g.py, w: P, h: P };
        for (const o of g.obstacles) {
          o.x -= move;
          if (!o.scored && o.x + o.w < px) {
            o.scored = true;
            g.cleared++;
          }
          const oy = groundY(g.h) - o.h;
          if (
            pr.x < o.x + o.w &&
            pr.x + pr.w > o.x &&
            pr.y < oy + o.h &&
            pr.y + pr.h > oy
          ) {
            // hit — game over
            g.phase = "over";
            const final = Math.floor(g.dist);
            if (final > g.best) {
              g.best = final;
              try {
                localStorage.setItem("toph404-best", String(final));
              } catch {}
            }
            setBest(g.best);
            setScore(final);
            setPhase("over");
          }
        }
        g.obstacles = g.obstacles.filter((o) => o.x + o.w > -40);
      }

      draw();
      g.raf = requestAnimationFrame(frame);
    };

    // helper: player's resting top
    function gy0(gg: Game) {
      return groundY(gg.h) - P;
    }

    resetGame(false);
    g.raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(g.raf);
      ro.disconnect();
    };
  }, [groundY, resetGame]);

  // ---- input ----------------------------------------------------------
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        if (phaseRef.current === "playing") jump();
        else start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [jump, start]);

  const onSurface = useCallback(() => {
    if (phaseRef.current === "playing") jump();
    else start();
  }, [jump, start]);

  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Top rule — wordmark home + error stamp */}
      <header className="flex items-center justify-between px-5 md:px-8 py-5 rule-b">
        <Link
          href="/"
          aria-label="Taufik Akbar Hidayat — home"
          className="font-mono text-xl font-bold tracking-tight text-ink leading-none hover:text-accent transition-colors"
        >
          T<span className="italic text-accent">A</span>H
        </Link>
        <span className="meta">ERROR // 404</span>
      </header>

      <div className="flex-1 flex flex-col justify-start px-5 md:px-8 py-8 md:py-10 max-w-6xl mx-auto w-full">
        {/* Game panel — spec-sheet frame, up top so it lands in view */}
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="meta">TOPH-RUN // v1.0</span>
            <span className="meta hidden sm:block">
              {isTouch ? "TAP TO JUMP" : "SPACE / ↑ TO JUMP"}
            </span>
          </div>

          <div
            className="relative border border-ink/15 bg-paper overflow-hidden"
            data-cursor="hover"
          >
            {/* corner ticks */}
            <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-ink/40" />
            <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-ink/40" />
            <span className="pointer-events-none absolute left-0 bottom-0 h-3 w-3 border-l border-b border-ink/40" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-ink/40" />

            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                e.preventDefault();
                onSurface();
              }}
              className="block w-full select-none h-[240px] sm:h-[280px] lg:h-[340px]"
              style={{ touchAction: "none" }}
              aria-label="404 endless runner — press space or tap to jump the obstacles"
              role="img"
            />

            {/* Idle / Game-over overlay */}
            {phase !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-paper/70 backdrop-blur-[1px] text-center px-6">
                {phase === "over" ? (
                  <>
                    <span className="meta">Wiped out</span>
                    <div className="font-extrabold tracking-[-0.03em] text-4xl md:text-5xl">
                      {String(score).padStart(5, "0")}
                      <span className="text-ink/40 text-lg ml-2 font-mono font-normal">
                        M
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-ink/50">
                      {score >= best && score > 0
                        ? "NEW BEST — the map bends for no one."
                        : `BEST ${String(best).padStart(5, "0")} M`}
                    </p>
                    <button
                      onClick={onSurface}
                      className="mt-1 bg-ink text-paper px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
                    >
                      Run it back →
                    </button>
                  </>
                ) : (
                  <>
                    <span className="meta">Press to start</span>
                    <button
                      onClick={onSurface}
                      className="bg-accent text-paper px-6 py-3 text-sm font-medium hover:bg-ink transition-colors"
                    >
                      {isTouch ? "Tap to run" : "Press space to run"}
                    </button>
                    <p className="font-mono text-[11px] text-ink/40 max-w-xs">
                      You are the blue block. The ink walls are dead pages.
                      Don&apos;t touch them.
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Editorial headline + the way home, under the game */}
        <div className="mt-10 md:mt-12">
          <span className="meta block mb-3">Response 404 — no such page</span>
          <h1
            className="font-extrabold tracking-[-0.05em] leading-[0.82]"
            style={{ fontSize: "clamp(72px, 17vw, 210px)" }}
          >
            You&apos;re
            <br />
            <span className="text-accent">off the map.</span>
          </h1>
          <p className="mt-6 max-w-md text-ink/60 text-balance leading-relaxed">
            This route doesn&apos;t exist. While you&apos;re here — you&apos;re
            the blue cursor. Hurdle the dead pages, clock your distance, then
            take the road home.
          </p>

          {/* The way home */}
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-lg font-medium hover:text-accent transition-colors"
            >
              <span className="inline-block transition-transform group-hover:-translate-x-1">
                ←
              </span>
              Take the road home
            </Link>
            <a
              href={`mailto:workwithtoph@gmail.com`}
              className="text-sm text-ink/50 hover:text-accent transition-colors"
            >
              …or tell me what you were looking for
            </a>
          </div>
        </div>
      </div>

      <footer className="px-5 md:px-8 py-5 rule-t flex items-center justify-between">
        <span className="meta">Lost // but not for long</span>
        <span className="meta hidden sm:block">© 2026 Taufik Akbar Hidayat</span>
      </footer>
    </main>
  );
}
