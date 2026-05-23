"use client"
import React from 'react'
import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Assistant Analyste de Données / IA',
    company: 'Simplon',
    desc: ['Collecte, nettoyage et analyse de données', 'Conception de modèles analytiques', 'Visualisation & interprétation', 'Optimisation des performances']
  },
  {
    role: 'Chargé de Développement Web & Mobile',
    company: 'Community Manager',
    desc: ['Développement d’applications modernes', 'Optimisation des performances web', 'Création de solutions digitales', 'Amélioration UX/UI']
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="section-heading">Expérience</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Histoire professionnelle orientée impact</h2>
        </div>
        <div className="tag-pill">Data · IA · Produit</div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {experiences.map((experience, index) => (
          <motion.article
            key={experience.role}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="glass-panel rounded-[32px] p-6 border border-white/10 shadow-[0_35px_75px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{experience.role}</p>
                <p className="mt-2 text-sm text-gray-400">{experience.company}</p>
              </div>
              <span className="tag-pill">{index === 0 ? 'IA' : 'Web & Mobile'}</span>
            </div>

            <ul className="mt-5 space-y-3 text-gray-300">
              {experience.desc.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-electric" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
