'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Heart } from 'lucide-react'

export default function AuthorBio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="autora" className="py-20 lg:py-32 bg-gradient-to-b from-white to-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Quem criou este <span className="text-gradient-gold">material</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-soft overflow-hidden"
        >
          <div className="grid md:grid-cols-5 gap-8">
            {/* Author Image */}
            <div className="md:col-span-2 relative aspect-square md:aspect-auto bg-gradient-beige">
              <Image
                src="https://cdn.abacus.ai/images/e0637b3a-b7c4-4c39-80ec-3ae88b3ac34b.png"
                alt="Juelma Nele Vunge"
                fill
                className="object-cover"
              />
            </div>

            {/* Author Bio */}
            <div className="md:col-span-3 p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A2E] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Juelma Nele Vunge</h3>
                  <p className="text-gray-600">Mãe, Esposa, Advogada e Professora</p>
                </div>
              </div>

              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Eu sou Juelma Nele Vunge; sou mãe, esposa, advogada e professora. A minha história com Deus sempre passou pela Igreja Católica: cresci entre terços, coros, catequeses e a vida comunitária.
                </p>
                <p>
                  Como muitos católicos que se afastaram da Igreja, buscando soluções em outros Credos, eu também passei por isso. Vivi momentos de dúvidas sobre a veracidade da Igreja, questionamentos e me afastei.
                </p>
                <p>
                  Mas foi justamente aí que o Senhor me encontrou de novo e reacendeu em mim o desejo de compreender melhor a fé e de viver com verdade aquilo que professamos.
                </p>
                <p>
                  No caminho de estudo, oração e discernimento, fui descobrindo que a Igreja, com toda a sua riqueza, doutrina e tradição, é totalmente Cristocêntrica, tudo que Nela se faz, tem em Vista Jesus Cristo, o nosso Salvador.
                </p>
                <p>
                  Essa descoberta mudou a minha forma de rezar, de participar da Missa e de viver a minha vocação.
                </p>
                <p className="font-medium text-gray-900">
                  Hoje, coloco os meus dons profissionais e pessoais: do Direito, da educação e do marketing digital ao serviço da evangelização. Quero ajudar outros católicos a conhecer a sua fé, aprofundá-la e vivê-la com mais consciência, amor e entrega.
                </p>
                <p className="italic text-[#D4AF37] font-medium">
                  Esta é a missão que Deus colocou no meu coração.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
