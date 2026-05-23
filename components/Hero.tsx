"use client"
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Stats from './Stats'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="hero-glow">
        <span />
        <span />
        <span />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(0,170,255,0.12),_transparent_18%),radial-gradient(circle_at_90%_20%,_rgba(138,43,226,0.12),_transparent_20%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-28 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="neon-pill">Développeur IA · Startups · Solutions premium</div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title font-semibold max-w-3xl leading-tight"
          >
            Gorgui Ndiaye — ingénieur Fullstack, mobile et architecte de solutions IA.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-3 text-lg md:text-xl text-gray-300"
          >
            <p>Je conçois des plateformes SaaS, des applications mobiles haut de gamme et des systèmes intelligents qui transforment les idées en produits scalables.</p>
            <p className="max-w-xl">J’allie performance, expérience utilisateur et intelligence artificielle pour des projets modernes, fiables et audacieux.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4"
          >
            <a href="#projects" className="btn-primary">Voir mes projets</a>
            <a href="/gorgui-ndiaye-cv.pdf" className="btn-ghost">Télécharger CV</a>
            <a href="#contact" className="btn-outline">Contactez-moi</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <Stats />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#08111f]/70 p-1 shadow-[0_40px_90px_rgba(0,0,0,0.3)]"
        >
          <div className="relative h-[520px] rounded-[34px] overflow-hidden bg-[#0b1322]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,170,255,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(138,43,226,0.12),transparent_35%)]" />
            <Image src="/profile.jpg" alt="Gorgui Ndiaye" fill className="object-cover" />
            <div className="absolute bottom-6 left-6 rounded-3xl border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-md text-white/90 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <div className="text-xs uppercase tracking-[0.35em] text-electric/90">Expertises</div>
              <div className="mt-3 grid gap-2 text-sm text-gray-200">
                <span>Fullstack Web</span>
                <span>SaaS & API</span>
                <span>IA et product design</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
