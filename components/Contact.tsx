"use client"
import React, { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  return (
    <section id="contact" className="py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="section-heading">Contact</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Échangeons sur votre projet</h2>
        </div>
        <div className="tag-pill">Disponible pour missions freelance</div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel rounded-[32px] border border-white/10 p-8 shadow-[0_35px_80px_rgba(0,0,0,0.18)]">
          <p className="text-gray-300 leading-7">
            Pour un projet IA, une application mobile, une plateforme SaaS ou une refonte produit,
            je propose une approche stratégique et une exécution technique rapide.
          </p>
          <div className="mt-8 space-y-4 text-gray-200">
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-electric/90">Téléphone</div>
              <p>+221 77 177 02 73</p>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-electric/90">Email</div>
              <p><a href="mailto:gorgui200304@gmail.com" className="text-electric">gorgui200304@gmail.com</a></p>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-electric/90">GitHub</div>
              <p><a href="https://github.com/gorguindiaye" className="text-electric">github.com/gorguindiaye</a></p>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-electric/90">Localisation</div>
              <p>Dakar, Sénégal</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setStatus('sending')
            setTimeout(() => setStatus('done'), 1000)
          }}
          className="glass-panel rounded-[32px] border border-white/10 p-8 shadow-[0_35px_80px_rgba(0,0,0,0.18)]"
        >
          <div className="space-y-4">
            <input required placeholder="Votre nom" className="input" />
            <input required type="email" placeholder="Votre email" className="input" />
            <input required placeholder="Sujet du projet" className="input" />
            <textarea required placeholder="Décrivez vos besoins" className="input h-36 resize-none" />
            <button type="submit" className="btn-primary w-full">{status === 'sending' ? 'Envoi...' : 'Envoyer le message'}</button>
            {status === 'done' && <div className="text-green-400">Message envoyé — merci, je reviens vers vous rapidement.</div>}
          </div>
        </form>
      </div>
    </section>
  )
}
