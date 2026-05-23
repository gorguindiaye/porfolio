import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-20 py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-gray-400">© {new Date().getFullYear()} Gorgui Ndiaye. Tous droits réservés.</div>
        <div className="flex gap-4">
          <a href="https://github.com/gorguindiaye" className="text-electric">GitHub</a>
          <a href="#" className="text-electric">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
