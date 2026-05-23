"use client"
import React from 'react'
import { motion } from 'framer-motion'

export default function Profile() {
  return (
    <section className="py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-10 lg:grid-cols-[1.25fr_0.85fr] items-start">
        <div>
          <div className="section-heading">Profil</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Ingénieur produit orienté IA et impact business</h2>
          <p className="mt-5 max-w-2xl text-gray-300 leading-8">
            Développeur web et mobile orienté innovation, efficacité et performance. Passionné par l’intelligence
            artificielle, l’analyse de données et la création d’applications modernes répondant à des problématiques
            concrètes et à des usages métiers réels.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Approche analytique', 'Résolution de problèmes', 'Optimisation', 'Créativité', 'Autonomie', "Esprit d'équipe"].map((item) => (
              <div key={item} className="glass-panel rounded-3xl border border-white/10 p-5">
                <div className="text-sm uppercase tracking-[0.18em] text-electric/90">{item}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[32px] border border-white/10 p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-electric/90">Approche</p>
              <h3 className="mt-3 text-2xl font-semibold">Méthode centrée performance</h3>
            </div>
          </div>
          <p className="mt-5 text-gray-300 leading-7">
            Création de parcours digitaux solides, optimisation des performances techniques et expérience intuitive pour
            des solutions SaaS et mobiles haut de gamme.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3 text-gray-200">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-electric" />
              <span>API robustes & microservices scalables</span>
            </div>
            <div className="flex items-start gap-3 text-gray-200">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-electric" />
              <span>Interfaces premium axées conversion</span>
            </div>
            <div className="flex items-start gap-3 text-gray-200">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-electric" />
              <span>IA appliquée pour accélérer la prise de décision</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
