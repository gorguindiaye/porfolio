"use client"
import React from 'react'
import { motion } from 'framer-motion'

const items = [
  { label: "Années d'expérience", value: 5 },
  { label: "Projets réalisés", value: 18 },
  { label: "Stacks maîtrisées", value: 12 }
]

export default function Stats() {
  return (
    <div className="flex gap-6">
      {items.map((it, idx) => (
        <motion.div key={it.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * idx }} className="bg-[#0b1220]/60 backdrop-blur-xs rounded-xl p-4 w-40">
          <div className="text-3xl font-bold text-electric">{it.value}+</div>
          <div className="text-sm text-gray-300">{it.label}</div>
        </motion.div>
      ))}
    </div>
  )
}
