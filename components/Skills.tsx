'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Machine Learning Libraries',
    skills: ['LangChain', 'LangGraph', 'TensorFlow', 'TensorFlow JS', 'PyTorch', 'Pandas', 'Numpy', 'Scikit-learn']
  },
  {
    title: 'Data Analytics Tools',
    skills: ['Metabase', 'Alteryx']
  },
  {
    title: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'C/C++']
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB']
  },
  {
    title: 'Web Frameworks',
    skills: ['Flask', 'FastAPI', 'NodeJs']
  },
  {
    title: 'Platforms',
    skills: ['AWS', 'Git', 'Kaggle', 'GCP', 'Azure']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="section-container bg-gray-800/30">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Software Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

