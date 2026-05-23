/**
 * Script d'optimisation d'images pour le portfolio.
 * Usage:
 * 1) déposer l'image source (haute résolution) en `public/profile-input.jpg`
 * 2) installer sharp: `npm install sharp --save-dev`
 * 3) lancer: `npm run images:optimize`
 */

const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const candidates = [
  path.join(__dirname, '..', 'public', 'profile-input.jpg'),
  path.join(__dirname, '..', 'public', 'profile-input.png'),
  path.join(__dirname, '..', 'public', 'profile.jpg'),
  path.join(__dirname, '..', 'profile.jpg'),
  path.join(__dirname, '..', 'profile.png'),
  path.join(__dirname, '..', 'profile-input.jpeg')
]

let INPUT = null
for(const c of candidates){
  if(fs.existsSync(c)){
    INPUT = c
    break
  }
}
const OUT_DIR = path.join(__dirname, '..', 'public')

async function run(){
  if(!INPUT){
    console.error('Fichier source manquant. Cherchés:', candidates.join(', '))
    process.exit(1)
  }

  // profil web (750x750) JPEG
  await sharp(INPUT).resize(750,750,{fit:'cover'}).jpeg({quality:90}).toFile(path.join(OUT_DIR,'profile.jpg'))

  // OG image 1200x630 PNG
  await sharp(INPUT).resize(1200,630,{fit:'cover'}).png({quality:90}).toFile(path.join(OUT_DIR,'profile-og.png'))

  // vignette 200x200 webp
  await sharp(INPUT).resize(200,200,{fit:'cover'}).webp({quality:85}).toFile(path.join(OUT_DIR,'profile-thumb.webp'))

  // avatar small 64x64 png
  await sharp(INPUT).resize(64,64,{fit:'cover'}).png({quality:80}).toFile(path.join(OUT_DIR,'profile-64.png'))

  console.log('Images générées dans /public : profile.jpg, profile-og.png, profile-thumb.webp, profile-64.png')
}

run().catch(err=>{console.error(err); process.exit(1)})
