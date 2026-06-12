"use client";

import { motion } from "framer-motion";

/**
 * The "living system" — orbiting UI fragments behind the hero headline.
 * Communicates that bookings, payments, and confirmations all flow through ohp,
 * without showing a literal dashboard.
 */
export function LivingSystem() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0">
      {/* Booking confirmation — top-left */}
      <Float
        delay={1.6}
        duration={8}
        className="left-[3%] top-[8%] sm:left-[8%] sm:top-[12%]"
        x={[0, 4, 0]}
        y={[0, -6, 0]}
      >
        <Card>
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06] text-[10px]">
              ✓
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                Booked
              </p>
              <p className="text-xs font-bold text-white">Elena · 10:30</p>
            </div>
          </div>
        </Card>
      </Float>

      {/* Payment notification — top-right */}
      <Float
        delay={1.9}
        duration={9}
        className="right-[2%] top-[14%] sm:right-[6%] sm:top-[18%]"
        x={[0, -4, 0]}
        y={[0, 5, 0]}
      >
        <Card>
          <div className="flex items-center gap-2.5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                Payment in
              </p>
              <p className="text-xs font-bold tabular-nums text-white">$240.00</p>
            </div>
            <span className="font-mono text-[10px] text-white/30">USD</span>
          </div>
        </Card>
      </Float>

      {/* Booking link pill — bottom-center, the "URL spreading" idea */}
      <Float
        delay={2.2}
        duration={6}
        className="bottom-[26%] left-1/2 -translate-x-1/2"
        x={[-2, 2, -2]}
        y={[0, -3, 0]}
      >
        <div className="rounded-full bg-white/[0.04] px-4 py-1.5 ring-1 ring-inset ring-white/10 backdrop-blur-md">
          <p className="font-mono text-[11px] text-white/70">
            ohp.co/<span className="text-white">atelier</span>
            <span className="ml-0.5 inline-block h-3 w-[1px] animate-pulse bg-white align-middle" />
          </p>
        </div>
      </Float>

      {/* Calendar slot — left-mid */}
      <Float
        delay={2.4}
        duration={10}
        className="left-[2%] top-[55%] sm:left-[10%] sm:top-[58%]"
        x={[0, 6, 0]}
        y={[0, -4, 0]}
      >
        <Card>
          <div className="flex items-center gap-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-md border border-white/15 text-[10px] font-bold text-white">
              30
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                THU
              </p>
              <p className="text-xs font-bold text-white">3 slots open</p>
            </div>
          </div>
        </Card>
      </Float>

      {/* Customer message — right-mid */}
      <Float
        delay={2.6}
        duration={11}
        className="right-[3%] bottom-[34%] sm:right-[8%] sm:bottom-[36%]"
        x={[0, -5, 0]}
        y={[0, 4, 0]}
      >
        <Card>
          <p className="text-[11px] leading-tight text-white/80">
            "Just confirmed. Can't wait 🙌"
          </p>
        </Card>
      </Float>
    </div>
  );
}

function Float({
  delay,
  duration,
  className,
  x,
  y,
  children,
}: {
  delay: number;
  duration: number;
  className: string;
  x: number[];
  y: number[];
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ x, y }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl bg-white/[0.03] px-3 py-2 backdrop-blur-md ring-1 ring-inset ring-white/[0.08]"
      style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.6), inset 0 1px 0 0 rgba(255,255,255,0.06)" }}
    >
      {children}
    </div>
  );
}
