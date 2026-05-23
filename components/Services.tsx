"use client"
import React from 'react'
import { motion } from 'framer-motion'

const services = [
  { title: 'Développement Web', detail: 'Applications SaaS, plateformes B2B et interfaces reactives.' },
  { title: 'Développement Mobile', detail: 'Apps Flutter et cross-platformes orientées expérience utilisateur.' },
  { title: 'Solutions SaaS', detail: 'Tableaux de bord, workflows métier et services scalables.' },
  { title: 'Intégration IA', detail: 'Automatisation intelligente et modèles prédictifs pour l’entreprise.' },
  { title: 'Analyse de Données', detail: 'Insight data-driven, visualisations et reporting stratégique.' },
  { title: 'UI/UX Design', detail: 'Design moderne, parcours fluides et interfaces premium.' }
]

export default function Services() {
  return (
    <section id="services" className="py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="section-heading">Services</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Accompagnement digital clé en main</h2>
        </div>
        <div className="tag-pill">Stratégie · Développement · IA</div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-panel rounded-[32px] border border-white/10 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.18)] hover:-translate-y-1 transition-transform"
          >
            <div className="inline-flex rounded-full bg-electric/10 px-3 py-2 text-sm font-medium text-electric">{String(index + 1).padStart(2, '0')}</div>
            <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-gray-300 leading-7">{service.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
