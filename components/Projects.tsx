"use client"
import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  { key: 'jamp', title: 'JAMP', desc: 'Plateforme de gestion pharmaceutique intelligente.', tech: ['Next.js', 'TypeScript', 'Tailwind', 'Firebase'] },
  { key: 'findmyid', title: 'FindMyID', desc: "Récupération de pièces d'identité via OCR.", tech: ['OCR', 'Firebase', 'Next.js'] },
  { key: 'participation', title: 'Plateforme de Participation Citoyenne', desc: 'Proposer, voter et suivre des idées.', tech: ['Flutter', 'Django REST'] },
  { key: 'health-ai', title: 'Assistant Santé IA', desc: "Diagnostic intelligent et recommandations.", tech: ['Machine Learning', 'Python', 'Django'] }
]

export default function Projects() {
  return (
    <section id="projects" className="py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="section-heading">Projets</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Solutions digitales innovantes</h2>
        </div>
        <div className="tag-pill">SaaS · Mobile · IA</div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.key}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-[#071025]/80 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.2)]"
          >
            <div className="absolute -right-8 top-6 h-24 w-24 rounded-full bg-electric/10 blur-3xl transition duration-500 group-hover:scale-110" />
            <div className="absolute left-6 top-6 h-3 w-16 rounded-full bg-violet/40" />
            <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
            <p className="mt-4 text-gray-300 leading-7">{project.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="tag-pill">{tech}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#" className="text-electric transition-colors duration-200 hover:text-white">GitHub</a>
              <a href="#" className="text-electric transition-colors duration-200 hover:text-white">Live Demo</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
