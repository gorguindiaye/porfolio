"use client"
import React from 'react'
import { motion } from 'framer-motion'

const groups = [
  { title: 'Frontend', items: ['React', 'Next.js', 'Flutter', 'Tailwind CSS', 'TypeScript'] },
  { title: 'Backend & API', items: ['Django', 'Django REST API', 'Firebase', 'PostgreSQL', 'API REST'] },
  { title: 'IA & Data', items: ['Machine Learning', 'Analyse de données', 'Visualisation', 'IA appliquée', 'Optimisation'] },
  { title: 'Outils', items: ['Git & GitHub', 'UI/UX Design', 'Figma', 'Storytelling', 'Gestion de projets'] }
]

const progressWidths = [
  '95%',
  '88%',
  '92%',
  '80%',
  '86%',
  '90%',
  '84%',
  '76%',
  '82%',
  '94%',
  '78%',
  '96%',
  '89%',
  '72%',
  '91%',
  '87%',
  '93%',
  '75%',
  '85%',
  '98%'
]

export default function Skills() {
  return (
    <section id="skills" className="py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="section-heading">Compétences</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Stacks et savoir-faire</h2>
        </div>
        <div className="tag-pill">Design UI/UX premium</div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {groups.map((g, groupIndex) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-6 border border-white/10 rounded-[28px] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">{g.title}</h3>
              <span className="tag-pill">Expert</span>
            </div>
            <div className="mt-5 space-y-5">
              {g.items.map((item, itemIndex) => {
                const width = progressWidths[(groupIndex * g.items.length + itemIndex) % progressWidths.length]
                return (
                  <div key={item} className="space-y-2">
                    <div className="flex items-center justify-between gap-4 text-sm text-gray-200">
                      <div className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-electric" />
                        <span>{item}</span>
                      </div>
                      <span className="text-xs text-gray-400">{width}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-electric to-violet transition-all" style={{ width }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
