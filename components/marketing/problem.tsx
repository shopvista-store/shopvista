"use client";

import { motion } from "framer-motion";

const pains = [
  { text: "Endless DMs.", x: "8%", y: "12%", size: "clamp(2rem, 5vw, 4rem)", rotate: -3 },
  { text: "Spreadsheets that lie.", x: "55%", y: "20%", size: "clamp(2.5rem, 6vw, 5rem)", rotate: 2 },
  { text: '"Did you get my deposit?"', x: "20%", y: "42%", size: "clamp(1.8rem, 4vw, 3rem)", rotate: -1 },
  { text: "No-shows.", x: "62%", y: "48%", size: "clamp(3rem, 7vw, 5.5rem)", rotate: 1 },
  { text: "Calendar conflicts.", x: "10%", y: "68%", size: "clamp(2rem, 5vw, 4rem)", rotate: 2 },
  { text: "Lost links.", x: "60%", y: "72%", size: "clamp(2.5rem, 6vw, 4.5rem)", rotate: -2 },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="relative overflow-hidden bg-[#0a0a0a] text-white"
    >
      {/* Editorial scatter of pain points */}
      <div className="relative h-[110vh] min-h-[800px]">
        {/* Background texture */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

        {/* Section label */}
        <div className="absolute inset-x-0 top-20 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/30">
            Chapter 01 · The problem
          </p>
        </div>

        {/* Scattered strikethrough pains */}
        {pains.map((p, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 16, rotate: p.rotate + 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="absolute font-display font-black tracking-tight text-white/40"
            style={{
              left: p.x,
              top: p.y,
              fontSize: p.size,
              textDecoration: "line-through",
              textDecorationThickness: "3px",
              textDecorationColor: "rgba(255,255,255,0.3)",
            }}
          >
            {p.text}
          </motion.span>
        ))}

        {/* Climactic statement — centered */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute inset-x-0 bottom-20 text-center"
        >
          <p className="font-display text-xl font-medium tracking-tight text-white/60 sm:text-2xl">
            So we built one that doesn't.
          </p>
        </motion.div>
      </div>

      {/* Bottom horizon line */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
}
