"use client";

import * as React from "react";
import { motion } from "framer-motion";

interface Point {
  day: string;
  revenue: number;
  orders: number;
}

export function RevenueChart({ data }: { data: Point[] }) {
  const w = 600;
  const h = 200;
  const pad = { l: 8, r: 8, t: 12, b: 24 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;

  // Guard against empty arrays and flat-zero series, both of which
  // make the y formula divide by zero and emit NaN to <circle cy>.
  const rawMax = data.length > 0 ? Math.max(...data.map((d) => d.revenue)) : 0;
  const max = rawMax > 0 ? rawMax * 1.15 : 1;
  const min = 0;
  const denomX = data.length > 1 ? data.length - 1 : 1;

  const points = data.map((d, i) => {
    const x = pad.l + (i / denomX) * innerW;
    const y = pad.t + innerH - ((d.revenue - min) / (max - min)) * innerH;
    return { x, y, ...d };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const area =
    points.length > 0
      ? `${path} L ${points[points.length - 1].x} ${pad.t + innerH} L ${points[0].x} ${pad.t + innerH} Z`
      : "";

  const [hover, setHover] = React.useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="grid h-[200px] place-items-center text-xs text-ink-400">
        No data yet.
      </div>
    );
  }

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
        <defs>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid */}
        {[0.25, 0.5, 0.75].map((t) => (
          <line
            key={t}
            x1={pad.l}
            y1={pad.t + innerH * t}
            x2={w - pad.r}
            y2={pad.t + innerH * t}
            stroke="#eeeef2"
            strokeDasharray="4 4"
          />
        ))}
        {/* Area */}
        <motion.path
          d={area}
          fill="url(#revFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        {/* Line */}
        <motion.path
          d={path}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        {/* Hover dots */}
        {points.map((p, i) => (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <rect
              x={p.x - innerW / data.length / 2}
              y={pad.t}
              width={innerW / data.length}
              height={innerH}
              fill="transparent"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r={hover === i ? 6 : 3}
              fill="#fff"
              stroke="#0a0a0a"
              strokeWidth={hover === i ? 3 : 2}
              className="transition-all"
            />
          </g>
        ))}
        {/* X labels */}
        {points.map((p, i) =>
          i % 2 === 0 ? (
            <text
              key={i}
              x={p.x}
              y={h - 6}
              textAnchor="middle"
              className="fill-ink-400 text-[10px]"
            >
              {new Date(p.day).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </text>
          ) : null
        )}
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xl bg-ink-900 px-2.5 py-1.5 text-xs font-bold text-white shadow-pop"
          style={{
            left: `${(points[hover].x / w) * 100}%`,
            top: `${(points[hover].y / h) * 100}%`,
          }}
        >
          ${points[hover].revenue}
          <div className="text-[9px] font-medium text-white/60">
            {points[hover].orders} orders
          </div>
        </div>
      )}
    </div>
  );
}
