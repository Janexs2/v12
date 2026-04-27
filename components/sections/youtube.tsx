"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Youtube, Check } from "lucide-react"

const conteudos = [
  "Vídeos educativos sobre autismo e TDAH",
  "Dicas práticas de alimentação e nutrição",
  "Receitas adaptadas para crianças atípicas",
  "Depoimentos de famílias atendidas",
  "Orientações sobre suplementação",
  "Respostas para suas dúvidas frequentes",
]

export function YouTubeSection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" style={{ background: '#565455' }}>
      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
        }}
      />
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>Conteúdo gratuito</span>
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.92]" style={{ color: '#f4efec' }}>
            CONTEÚDO EXCLUSIVO<br />
            NO{" "}
            <span style={{ color: '#FF0000' }}>YOUTUBE</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
          {/* Video embed */}
          <motion.div
            className="flex-1 rounded-2xl overflow-hidden"
            style={{ aspectRatio: '16/9', boxShadow: '0 12px 40px rgba(0,0,0,0.3)' }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${CONFIG.youtubeVideoId}?rel=0&modestbranding=1`}
              title="Canal Joice Mazzini — Nutrição e Autismo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: 'block', border: 'none', width: '100%', height: '100%', minHeight: 220 }}
            />
          </motion.div>

          {/* Content list */}
          <motion.div
            className="lg:w-[320px] flex-shrink-0"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <p className="text-sm font-bold tracking-widest uppercase mb-5" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>
              O que você vai encontrar:
            </p>
            <ul className="space-y-3 mb-8">
              {conteudos.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(148,110,61,0.3)' }}>
                    <Check className="w-3 h-3" style={{ color: '#edd896' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'rgba(244,239,236,0.75)', fontFamily: 'var(--font-sans)' }}>{c}</span>
                </li>
              ))}
            </ul>

            <a
              href={CONFIG.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 font-bold text-sm tracking-widest uppercase rounded-full transition-shadow duration-300"
              style={{ background: '#FF0000', color: 'white', boxShadow: '0 6px 24px rgba(255,0,0,0.3)', fontFamily: 'var(--font-sans)' }}
            >
              <Youtube className="w-4 h-4" />
              Inscrever no Canal
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
