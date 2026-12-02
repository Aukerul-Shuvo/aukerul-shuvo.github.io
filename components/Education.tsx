'use client'

import { motion } from 'framer-motion'

const education = [
  {
    degree: 'M.Sc. Engg. in Computer Science and Engineering',
    university: 'Rajshahi University of Engineering & Technology (RUET)',
    cgpa: 'CGPA 3.92/4.00',
    lines: [
      'Thesis (in progress): LLM and knowledge graph based report generation on crop productivity',
      'Supervisor: Prof. Dr. Md. Nazrul Islam Mondal'
    ]
  },
  {
    degree: 'B.Sc. Engg. in Computer Science and Engineering, 2022',
    university: 'Rajshahi University of Engineering & Technology (RUET)',
    cgpa: 'CGPA 3.75/4.00',
    lines: [
      'First Class with Honours, 5th in class',
      'Thesis: GAN-based synthetic tabular data generation (CTGAN)',
      'Supervisor: Barshon Sen'
    ]
  }
]

export default function Education() {
  return (
    <section id="education" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Education
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className="card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-2">
                {edu.degree}
              </h3>
              <p className="text-purple-400 font-semibold mb-2">{edu.university}</p>
              <p className="text-green-400 font-semibold mb-3">{edu.cgpa}</p>
              {edu.lines.map((line) => (
                <p key={line} className="text-gray-300 text-sm mb-1">{line}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
