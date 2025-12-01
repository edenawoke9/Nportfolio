"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import type { HTMLSection } from "some-module" // Assuming HTMLSection is imported from a module

export function About() {
  const containerRef = useRef<HTMLSection>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={containerRef} className="relative py-32 px-8 md:px-12 md:py-24 overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — ABOUT</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Meet Eden Awoke</h2>
      </motion.div>

      {/* About Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start max-w-6xl">
        {/* Left Column - Bio */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="border-l-2 border-white/20 pl-6">
            <h3 className="font-sans text-2xl md:text-3xl font-light mb-4">Full-Stack Developer</h3>
            <p className="text-foreground/80 leading-relaxed text-lg">
              I'm <span className="font-semibold">Eden Awoke</span>, a full-stack developer passionate about building
              beautiful and functional websites. My focus is on creating clean code and attractive designs that provide
              an easy-to-use experience and help build a loyal user base.
            </p>
          </div>

          <div className="space-y-4 mt-8">
            <div>
              <h4 className="font-mono text-xs tracking-widest text-muted-foreground mb-2">EXPERTISE</h4>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Node.js", "UI/UX", "Full-Stack"].map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Philosophy */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white/5 border border-white/10 rounded-lg p-8">
            <h4 className="font-sans text-xl font-light mb-4 italic">Philosophy</h4>
            <p className="text-foreground/70 leading-relaxed">
              I believe that great software comes from the intersection of thoughtful design and solid engineering.
              Every pixel matters, and every line of code should serve the user. I'm committed to building products that
              are not just functional, but delightful to use.
            </p>
          </div>

          <motion.div
            style={{ y }}
            className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-lg p-8"
          >
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground mb-3">FOCUS</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Clean, maintainable code
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Intuitive user experiences
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Performance optimization
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Accessible design
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mt-20 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
      />
    </section>
  )
}
