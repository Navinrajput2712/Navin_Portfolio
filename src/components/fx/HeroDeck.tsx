"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useFinePointer } from "@/lib/use-media";
import { useReduced } from "@/lib/use-reduced";

export type DeckCard = { src: string; title: string; tag: string; href: string };

// resting pose of each card in the fanned deck (left → right)
const pose = [
  { x: -46, y: 18, rz: -14, ry: 22, z: -120 },
  { x: -22, y: 4, rz: -6, ry: 12, z: -40 },
  { x: 0, y: -6, rz: 0, ry: 0, z: 60 },
  { x: 22, y: 6, rz: 7, ry: -12, z: -40 },
  { x: 46, y: 20, rz: 15, ry: -22, z: -120 },
];

/** Hero: a fan of photo cards floating in 3D. Follows the pointer; spreads apart and tilts back as you scroll. */
export default function HeroDeck({ cards }: { cards: DeckCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 90, damping: 18 });
  const rotX = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 90, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const spread = useTransform(scrollYProgress, [0, 1], [1, 1.55]);
  const tilt = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const deckRotX = useTransform(() => rotX.get() + tilt.get());

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[5/4] w-full max-w-[620px] [perspective:1600px]"
      onPointerMove={(e) => {
        if (!fine || reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* glow under the deck */}
      <div aria-hidden className="absolute inset-[12%] rounded-full opacity-70 blur-[70px]" style={{ background: "var(--grad)" }} />
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={reduce ? undefined : { rotateX: deckRotX, rotateY: rotY, y: lift }}>
        {cards.slice(0, 5).map((c, i) => (
          <Card key={c.src} card={c} i={i} spread={spread} reduce={reduce} />
        ))}
      </motion.div>
    </div>
  );
}

function Card({ card, i, spread, reduce }: { card: DeckCard; i: number; spread: MotionValue<number>; reduce: boolean }) {
  const p = pose[i];
  const x = useTransform(spread, (s) => `${p.x * s}%`);
  const rotateZ = useTransform(spread, (s) => p.rz * s);
  return (
    <motion.div
      className="absolute left-[29%] top-[14%] w-[42%] [transform-style:preserve-3d]"
      style={reduce ? { transform: `translateX(${p.x}%) rotate(${p.rz}deg)`, zIndex: 10 - Math.abs(i - 2) } : { x, rotateZ, rotateY: p.ry, z: p.z, zIndex: 10 - Math.abs(i - 2) }}
      initial={reduce ? false : { opacity: 0, y: "40%", rotateX: -50 }}
      animate={reduce ? undefined : { opacity: 1, y: `${p.y}%`, rotateX: 0 }}
      transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={card.href}
        className="group block animate-float overflow-hidden rounded-[20px] border border-white/15 bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] transition-transform duration-500 hover:-translate-y-3 hover:scale-[1.04]"
        style={{ animationDelay: `${-i * 1.3}s` }}
      >
        <div className="photo-shade relative aspect-[3/4]">
          <Image src={card.src} alt="" fill sizes="(max-width: 768px) 40vw, 260px" className="object-cover transition-transform duration-700 group-hover:scale-110" priority={i === 2} />
          <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur">{card.tag}</span>
            <p className="mt-1.5 text-[14px] font-semibold leading-tight text-white">{card.title}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
