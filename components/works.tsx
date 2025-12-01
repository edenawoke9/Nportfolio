"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with real-time inventory and payment processing",
    tags: ["Next.js", "React", "Stripe", "PostgreSQL"],
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
    year: "2024",
  },
  {
    title: "Design System",
    description: "Comprehensive component library with accessibility-first approach",
    tags: ["TypeScript", "React", "Tailwind CSS", "Storybook"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
    year: "2024",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time data visualization with custom charts and metrics",
    tags: ["React", "D3.js", "Node.js", "WebSockets"],
    image: "/abstract-memory-storage-visualization.jpg",
    year: "2023",
  },
  {
    title: "Content Management System",
    description: "Headless CMS with intuitive UI for content creators",
    tags: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL"],
    image: "/sound-wave-visualization-dark-theme.jpg",
    year: "2023",
  },
]

export function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
  }

  return (
    <section className="relative py-32 px-8 md:px-12 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — SELECTED WORKS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Featured Projects</h2>
      </motion.div>

      {/* Projects List */}
      <div ref={containerRef} onMouseMove={handleMouseMove} className="relative">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-8 md:py-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <a href="#" data-cursor-hover className="group">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                {/* Left - Year and Title */}
                <div className="flex-1">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest block mb-4">
                    {project.year}
                  </span>
                  <motion.h3
                    className="font-sans text-3xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-white/70 transition-colors duration-300"
                    animate={{
                      x: hoveredIndex === index ? 20 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {project.title}
                  </motion.h3>
                  <p className="text-foreground/60 mt-3 max-w-2xl leading-relaxed">{project.description}</p>
                </div>

                {/* Right - Tags */}
                <div className="flex gap-2 flex-wrap md:flex-col md:gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {hoveredIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 rounded-lg overflow-hidden border border-white/10 h-64 md:h-80"
                >
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    style={{
                      filter: "grayscale(30%) contrast(1.1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-[#2563eb]/10 mix-blend-overlay" />
                </motion.div>
              )}
            </a>
          </motion.div>
        ))}

        {/* Floating Image for mouse tracking */}
        <motion.div
          className="hidden md:block absolute pointer-events-none z-50 w-64 h-40 md:w-80 md:h-48 overflow-hidden rounded-lg"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-320%",
          }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.2 }}
        >
          {hoveredIndex !== null && (
            <motion.img
              src={projects[hoveredIndex].image}
              alt={projects[hoveredIndex].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                filter: "grayscale(50%) contrast(1.1)",
              }}
            />
          )}
          {/* Glitch overlay */}
          <div className="absolute inset-0 bg-[#2563eb]/10 mix-blend-overlay" />
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-white/10 mt-12" />
    </section>
  )
}
