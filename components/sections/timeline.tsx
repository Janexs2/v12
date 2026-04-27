"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CONFIG } from "@/lib/config"

const etapas = [
  {
    id: "antes",
    titulo: "ANTES",
    numero: "01",
    conteudo: "Envio um questionário prévio para saber mais sobre o paciente e seu histórico clínico.",
  },
  {
    id: "durante",
    titulo: "DURANTE",
    numero: "02",
    conteudo: "Realizo a anamnese, onde o paciente especifica suas principais queixas. Conversamos sobre o estilo de vida, hábitos alimentares, saúde intestinal e muito mais. Realizamos as primeiras metas de intervenção.",
  },
  {
    id: "apos",
    titulo: "APÓS",
    numero: "03",
    conteudo: "Realizo a prescrição de suplementações iniciais para o acompanhamento nutricional. Envio o plano alimentar e o pedido de exames laboratoriais para investigação de alergias, deficiências nutricionais, inflamação etc.",
  },
  {
    id: "proxima",
    titulo: "PRÓXIMA",
    numero: "04",
    conteudo: "Avaliamos os ganhos da primeira fase e fazemos a leitura dos exames. Cada consulta tem uma fase específica do tratamento, individualizado de acordo com a necessidade de cada paciente.",
  },
]

export function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="timeline" className="py-20 md:py-32 relative overflow-hidden" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-px" style={{ background: '#946e3d' }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}>Passo a passo</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.92]" style={{ color: '#565455' }}>
            COMO É A<br />
            <span style={{ color: '#946e3d' }}>CONSULTA?</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Steps nav */}
          <div className="flex flex-row lg:flex-col gap-2 lg:gap-3 lg:w-56 flex-shrink-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {etapas.map((etapa, i) => (
              <button
                key={etapa.id}
                onClick={() => setActiveIndex(i)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 flex-shrink-0 lg:flex-shrink"
                style={{
                  background: activeIndex === i ? '#946e3d' : 'rgba(148,110,61,0.06)',
                  border: `1px solid ${activeIndex === i ? '#946e3d' : 'rgba(148,110,61,0.15)'}`,
                  color: activeIndex === i ? 'white' : '#565455',
                  boxShadow: activeIndex === i ? '0 6px 20px rgba(148,110,61,0.25)' : 'none',
                }}
              >
                <span className="font-serif text-lg font-light opacity-60" style={{ minWidth: 28 }}>{etapa.numero}</span>
                <span className="font-bold text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-sans)' }}>{etapa.titulo}</span>
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="flex-1">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Text */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="font-serif text-6xl md:text-8xl font-light" style={{ color: 'rgba(148,110,61,0.12)', display: 'block', lineHeight: 1, marginBottom: 16 }}>
                      {etapas[activeIndex].numero}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl mb-4" style={{ color: '#946e3d' }}>
                      {etapas[activeIndex].titulo}
                    </h3>
                    <p className="text-base md:text-lg leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                      {etapas[activeIndex].conteudo}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  className="mt-10 flex items-center gap-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex-1 h-px" style={{ background: 'rgba(148,110,61,0.15)' }} />
                  <div className="flex items-center gap-2 rounded-full px-4 py-2" style={{ background: 'rgba(148,110,61,0.08)', border: '1px solid rgba(148,110,61,0.15)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={CONFIG.fotoCircular}
                      alt={CONFIG.nome}
                      style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', border: '2px solid white' }}
                    />
                    <span className="text-xs font-medium" style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}>Joice Mazzini</span>
                  </div>
                  <div className="flex-1 h-px" style={{ background: 'rgba(148,110,61,0.15)' }} />
                </motion.div>
              </div>

              {/* Side image */}
              <motion.div
                className="lg:w-52 flex-shrink-0 hidden lg:block"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: '3/4', boxShadow: '0 8px 32px rgba(148,110,61,0.15)', border: '4px solid white' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CONFIG.imgDecor3}
                    alt="Consulta"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Progress dots */}
            <div className="flex gap-2 mt-8">
              {etapas.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: activeIndex === i ? 28 : 8,
                    height: 8,
                    background: activeIndex === i ? '#946e3d' : 'rgba(148,110,61,0.2)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-3.5 font-bold text-sm tracking-widest uppercase rounded-full text-white transition-shadow duration-300"
            style={{ background: '#946e3d', boxShadow: '0 6px 24px rgba(148,110,61,0.3)', fontFamily: 'var(--font-sans)' }}
          >
            Agendar Minha Consulta
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
