"use client"

import Hero from "@/components/hero/Hero"
import Navbar from "@/components/navbar/Navbar"
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "1000%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.2])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col" >
        <main  ref={sectionRef}>
          <motion.div style={{ y, scale }}>
            <Navbar />
            <Hero />
          </motion.div>

          {children}
        </main>
      </div>
    </MotionConfig>


  )
}
