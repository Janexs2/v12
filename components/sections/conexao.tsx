"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Check } from "lucide-react"

const evaluationItems = [
  "Histórico clínico completo",
  "Exames laboratoriais",
  "Sintomas gastrointestinais",
  "Comportamento alimentar",
  "Rotina da família",
  "Sensibilidades sensoriais",
  "Sono e comportamento",
  "Necessidade de suplementação",
]

export function Conexao() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" style={{ background: '#565455' }}>
      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)`,
        }}
      />
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full pointer-events-none" style={{ border: '1px solid rgba(237,216,150,0.1)' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>Como funciona</span>
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.92] mb-4" style={{ color: '#f4efec' }}>
            CONSULTA<br />
            <span style={{ color: '#edd896' }}>INDIVIDUALIZADA</span>
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: 'rgba(244,239,236,0.55)', fontFamily: 'var(--font-sans)' }}>
            Cada criança é única. Por isso, o plano também precisa ser.
          </p>
        </motion.div>

        {/* Two columns layout */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Checklist */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-bold tracking-widest uppercase mb-6" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>
              O que avaliamos:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {evaluationItems.map((item, i) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-3 py-3 px-4 rounded-xl"
                  style={{ background: 'rgba(244,239,236,0.07)', border: '1px solid rgba(237,216,150,0.12)' }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                >
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(148,110,61,0.3)' }}>
                    <Check className="w-3 h-3" style={{ color: '#edd896' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'rgba(244,239,236,0.75)', fontFamily: 'var(--font-sans)' }}>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image + text */}
          <motion.div
            className="lg:w-[360px] flex-shrink-0"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-2xl overflow-hidden mb-6" style={{ aspectRatio: '4/3', boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.imgDecor2}
                alt="Consulta individualizada"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div className="rounded-2xl p-6" style={{ background: 'rgba(244,239,236,0.07)', border: '1px solid rgba(237,216,150,0.12)' }}>
              <p className="font-serif text-xl mb-3 italic" style={{ color: '#edd896' }}>
                "Atendimento além da planilha alimentar."
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(244,239,236,0.6)', fontFamily: 'var(--font-sans)' }}>
                Cada consulta considera o contexto da família, as particularidades do paciente e as metas realistas para sua realidade.
              </p>
            </div>

            <div className="mt-6">
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex w-full items-center justify-center px-8 py-3.5 font-bold text-sm tracking-widest uppercase rounded-full text-white transition-shadow duration-300"
                style={{ background: '#946e3d', boxShadow: '0 6px 24px rgba(148,110,61,0.35)', fontFamily: 'var(--font-sans)' }}
              >
                Agendar Minha Consulta
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
