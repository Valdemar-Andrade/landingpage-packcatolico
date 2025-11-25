'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import WhatsAppButton from './whatsapp-button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="https://cdn.abacus.ai/images/20c8ec2c-71a1-49a0-8098-abb2b8b99398.png"
            alt="Fundo católico sereno"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-white" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-gold px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#C19A2E]" />
              <span className="text-sm font-medium text-[#8B7355]">Transformação Espiritual Completa</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Desperte para uma vida de <span className="text-gradient-gold">oração profunda</span> e <span className="text-gradient-gold">paz interior</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              O Pack Católico une fé e organização em um só lugar: descubra como rezar com o coração, estruturar seus dias com propósito divino e viver cada momento em comunhão com Deus.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <WhatsAppButton size="lg" />
            </div>

            <p className="text-sm text-gray-500 mt-6">
              ✨ E-book + Devocional + Planner Diário + Mural de Oração
            </p>
          </motion.div>

          {/* Right: Product Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { src: 'https://cdn.abacus.ai/images/f88f0700-80aa-4406-8bac-0cfa02897e7a.png', alt: 'E-book Católico', delay: 0.3 },
                { src: 'https://cdn.abacus.ai/images/91591dc6-36fe-4eeb-a502-7271bdb9b2bc.png', alt: 'Devocional', delay: 0.4 },
                { src: 'https://cdn.abacus.ai/images/5ee9f5eb-bd11-4496-b638-158e701cbb2d.png', alt: 'Planner Diário', delay: 0.5 },
                { src: 'https://cdn.abacus.ai/images/0653c4d7-8b73-428d-8a86-fdfd1dcb2cf1.png', alt: 'Mural de Oração', delay: 0.6 }
              ].map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: product.delay }}
                  className="relative aspect-[2/3] bg-gradient-beige rounded-xl shadow-soft hover:shadow-soft-hover transition-all duration-300 overflow-hidden group"
                >
                  <Image
                    src={product.src}
                    alt={product.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
