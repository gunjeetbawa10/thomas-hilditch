"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ThomasHilditchHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ names: "", email: "", date: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["42vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["54vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.22, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });
  const lx = useTransform(ss, [0.05, 0.52], [-260, 0]);
  const lr = useTransform(ss, [0.05, 0.52], [-14, 0]);
  const rx = useTransform(ss, [0.05, 0.52], [260, 0]);
  const rr = useTransform(ss, [0.05, 0.52], [14, 0]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#161314]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Thomas Hilditch</a>
          <a href="#book" className="underline underline-offset-4">Check Date</a>
        </div>
      </header>

      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#7C2334]">LONDON · HITCHED TOP SUPPLIER · UAL PHOTOGRAPHY</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Thomas Hilditch</h1>
          </motion.div>

          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-[#161314] shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/hero.jpg" alt="London editorial wedding couple" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 text-[#FAF7F2] lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6B8C0]">LONDON WEDDINGS &amp; EDITORIAL EVENTS</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Modern London celebrations, photographed with style.</p>
            </motion.div>
          </motion.div>

          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-[#161314]/55">
            SCROLL TO EXPAND ↓
          </motion.p>
        </div>
      </section>

      <section ref={scRef} className="overflow-hidden border-y border-[#161314]/12 bg-[#F0EAE0] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7C2334]">@THOMASXPHOTOGRAPHY · LONDON</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Selected Weddings &amp; Events</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div style={{ x: lx, rotate: lr }} className="bg-white p-3 shadow-2xl shadow-black/10">
              <img src="/images/hero.jpg" alt="London wedding editorial" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#161314]/60">01 / CITY &amp; TOWNHOUSE WEDDINGS</p>
            </motion.div>
            <motion.div style={{ x: rx, rotate: rr }} className="bg-white p-3 shadow-2xl shadow-black/10">
              <img src="/images/editorial.jpg" alt="Golden hour coastal wedding" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#161314]/60">02 / DESTINATION &amp; GOLDEN HOUR</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="book" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7C2334]">T.HILDITCHPHOTO@GMAIL.COM · LONDON</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Inquire for 2026–2027</h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#7C2334] pt-6 text-2xl italic">Thank you, {form.names}. Thomas will reply to {form.email} shortly.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Couple names" value={form.names} onChange={(e) => setForm({ ...form, names: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334]" />
              <input type="text" placeholder="Wedding date & venue" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#7C2334] bg-[#7C2334] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF7F2] transition hover:bg-transparent hover:text-[#7C2334]">Check Availability</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
