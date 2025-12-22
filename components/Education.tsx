'use client'

import { motion } from 'framer-motion'

const education = [
  {
    degree: 'Master of Science (Engg.)',
    department: 'Dept. of Computer Science & Engineering',
    university: 'Rajshahi University of Engineering & Technology',
    location: 'RAJSHAHI-6204, Bangladesh',
    cgpa: 'CGPA: 3.92/4.00',
    note: 'Thesis remaining'
  },
  {
    degree: 'Bachelor of Science (Engg.)',
    department: 'Dept. of Computer Science & Engineering',
    university: 'Rajshahi University of Engineering & Technology',
    location: 'RAJSHAHI-6204, Bangladesh',
    cgpa: 'CGPA: 3.75/4.00',
    note: 'First Class with Honors (5th)'
  }
]

export default function Education() {
  return (
    <section id="education" className="section-container bg-gray-800/30">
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
              key={index}
              className="card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-2">
                {edu.degree}
              </h3>
              <p className="text-lg text-gray-300 mb-1">{edu.department}</p>
              <p className="text-purple-400 font-semibold mb-2">{edu.university}</p>
              <p className="text-gray-400 text-sm mb-2">{edu.location}</p>
              <p className="text-green-400 font-semibold mb-2">{edu.cgpa}</p>
              <p className="text-gray-500 text-sm italic">{edu.note}</p>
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
            Thesis
          </h3>
          <h4 className="text-xl text-purple-400 mb-3">
            Generative Adversarial Network based Synthetic Data Generation System
          </h4>
          <p className="text-gray-400 mb-2">
            <span className="font-semibold">Period:</span> April 2021 - November 2022
          </p>
          <p className="text-gray-400 mb-2">
            <span className="font-semibold">Supervisor:</span> Barshon Sen, Assistant Professor, Dept. of Computer Science & Engineering, RUET
          </p>
          <p className="text-gray-300 leading-relaxed">
            Conducted research focused on enhancing synthetic tabular data generation using Conditional Tabular 
            Generative Adversarial Networks (CTGAN). Performed extensive exploratory data analysis (EDA), 
            addressing issues such as missing values, skewed feature distributions, class imbalance etc. 
            through targeted preprocessing techniques. Developed and applied a robust evaluation framework, 
            including principal component analysis (PCA), statistical tests (Kolmogorov-Smirnov, logistic detection etc.), 
            mutual information analysis, feature importance analysis etc. to validate synthetic data quality. 
            Achieved high validation accuracy using machine learning algorithms, notably attaining 98.2% and 
            96.3% accuracy with XGBoost on real and synthetic data, respectively.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

