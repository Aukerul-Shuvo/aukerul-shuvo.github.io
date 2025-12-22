'use client'

import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'

const certifications = [
  {
    name: 'Alteryx Designer Core Certification',
    issuer: 'Alteryx',
    link: 'Credential Link'
  },
  {
    name: 'Generative Adversarial Networks(GANs) Specialization',
    issuer: 'DeepLearning.AI',
    link: 'Credential Link'
  },
  {
    name: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    link: 'Credential Link'
  }
]

export default function Certifications() {
  return (
    <section id="certifications" className="section-container bg-gray-800/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="card text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <FaCertificate className="text-4xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-400 mb-2">
                {cert.name}
              </h3>
              <p className="text-gray-400 mb-4">{cert.issuer}</p>
              <a
                href="#"
                className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
              >
                {cert.link} →
              </a>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-12 max-w-3xl mx-auto card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-blue-400 mb-4">
            Publication
          </h3>
          <h4 className="text-xl text-purple-400 mb-2">
            Location based Probabilistic Load Forecasting of EV Charging Sites: Deep Transfer Learning with Multi-Quantile Temporal Convolutional Network
          </h4>
          <p className="text-gray-400">
            <span className="font-semibold">Conference:</span> International Conference on Architecture of Computing Systems
          </p>
          <p className="text-gray-400">
            <span className="font-semibold">Date:</span> April 2025
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

