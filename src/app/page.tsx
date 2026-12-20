"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const TIMELINE = [
  { time: "10:30", title: "Quiet Prep & Details", note: "Natural window light, champagne flutes, and nervous laughter in a London townhouse." },
  { time: "14:00", title: "Ceremony & Confetti", note: "Unobtrusive documentary coverage capturing every tear and wild confetti tunnel." },
  { time: "18:30", title: "Golden Hour Portraits", note: "15 relaxed minutes strolling London streets — zero awkward posing." },
  { time: "21:30", title: "Flash & Dance Floor", note: "High-energy editorial flash frames as the reception kicks off." },
];

export default function ThomasHilditchCurtain() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ names: "", email: "", date: "" });

  // Split-Door Curtain Reveal on Scroll (Unique to Thomas!)
  const doorRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: doorRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const leftDoorX = useTransform(smooth, [0, 0.78], ["0%", "-100%"]);
  const rightDoorX = useTransform(smooth, [0, 0.78], ["0%", "100%"]);
  const imgScale = useTransform(smooth, [0, 1], [1.14, 1]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#161314] selection:bg-[#7C2334] selection:text-[#FAF7F2]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Thomas Hilditch</a>
          <a href="#book" className="underline underline-offset-4">London Weddings</a>
        </div>
      </header>

      {/* Split Curtain Opening — Sticky with overflow-x: clip fixed! */}
      <section ref={doorRef} className="relative h-[180vh] bg-[#161314]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.img style={{ scale: imgScale }} src="/images/hero.jpg" alt="London wedding couple" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
          <div className="absolute right-8 bottom-12 left-8 text-[#FAF7F2] lg:right-14 lg:left-14">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6B8C0]">HITCHED TOP SUPPLIER · UAL PHOTOGRAPHY · LONDON</p>
            <h2 className="font-serif mt-2 text-4xl sm:text-6xl">Modern London celebrations, photographed with style.</h2>
          </div>

          {/* Left & Right Curtain Doors Parting on Scroll */}
          <motion.div style={{ x: leftDoorX }} className="absolute top-0 bottom-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-[#161314]/15 bg-[#FAF7F2] pr-6 sm:pr-12">
            <h1 className="font-serif text-4xl sm:text-7xl">Thomas</h1>
          </motion.div>
          <motion.div style={{ x: rightDoorX }} className="absolute top-0 right-0 bottom-0 z-20 flex w-1/2 items-center justify-start bg-[#FAF7F2] pl-6 sm:pl-12">
            <h1 className="font-serif text-4xl italic text-[#7C2334] sm:text-7xl">Hilditch</h1>
          </motion.div>
        </div>
      </section>

      {/* Anatomy of a London Wedding Day */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7C2334]">ANATOMY OF A LONDON WEDDING</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">From morning champagne to last dance flash.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {TIMELINE.map((t) => (
              <div key={t.time} className="border-t border-[#161314]/20 pt-5">
                <span className="font-serif text-2xl italic text-[#7C2334]">{t.time}</span>
                <h3 className="font-serif mt-3 text-2xl">{t.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#161314]/70">{t.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="border-t border-[#161314]/12 bg-[#F0EAE0] py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7C2334]">T.HILDITCHPHOTO@GMAIL.COM · @THOMASXPHOTOGRAPHY</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Check 2026 &amp; 2027 Dates</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#7C2334] pt-6 text-2xl italic">Thank you, {form.names}. Thomas will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Couple names" value={form.names} onChange={(e) => setForm({ ...form, names: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334]" />
              <input type="text" placeholder="Wedding date & London venue" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border-b border-[#161314]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C2334] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#7C2334] bg-[#7C2334] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF7F2] transition hover:bg-transparent hover:text-[#7C2334]">Check Availability</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
