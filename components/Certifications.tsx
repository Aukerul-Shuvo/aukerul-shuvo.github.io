'use client'

import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'

const publications = [
  {
    authors: 'Md. Aukerul Moin Shuvo, Md. Nazrul Islam Mondal',
    title: 'BD-AgriKG: A Knowledge Graph and Bilingual Text2Cypher Benchmark for Crop Suitability and Productivity in Bangladesh',
    venue: 'NORA 2026, workshop at AACL-IJCNLP 2026',
    links: [{ label: 'ACL Anthology', href: 'https://aclanthology.org/2026.nora-1.6/' }, { label: 'Code', href: 'https://github.com/Aukerul-Shuvo/BD-AgriKG' }]
  },
  {
    authors: 'Mohammad Wazed Ali, Asif bin Mustafa, Md. Aukerul Moin Shuvo, Bernhard Sick',
    title: 'Location based Probabilistic Load Forecasting of EV Charging Sites: Deep Transfer Learning with Multi-Quantile Temporal Convolutional Network',
    venue: 'ARCS 2025',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2409.11862' }]
  }
]

const certifications = [
  { name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI' },
  { name: 'Generative Adversarial Networks (GANs) Specialization', issuer: 'DeepLearning.AI' }
]

function Authors({ authors }: { authors: string }) {
  const me = 'Md. Aukerul Moin Shuvo'
  const parts = authors.split(me)
  return (
    <p className="text-gray-400 text-sm mb-2">
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <span className="text-gray-200 font-semibold">{me}</span>}
        </span>
      ))}
    </p>
  )
}

export default function Certifications() {
  return (
    <section id="publications" className="section-container bg-gray-800/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Publications
        </h2>
        <div className="space-y-6 max-w-4xl mx-auto">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-blue-400 mb-2">{pub.title}</h3>
              <Authors authors={pub.authors} />
              <p className="text-purple-400 text-sm mb-3">{pub.venue}</p>
              <div className="flex gap-4">
                {pub.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-300 hover:text-blue-200 underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <h2 id="certifications" className="text-3xl font-bold mt-16 mb-8 gradient-text text-center">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              className="card flex items-center gap-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <FaCertificate className="text-3xl text-blue-400 shrink-0" />
              <div>
                <h3 className="text-base font-semibold text-blue-300">{cert.name}</h3>
                <p className="text-gray-400 text-sm">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
