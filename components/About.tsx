'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-8 gradient-text text-center">
          About Me
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            I am a <span className="text-blue-400 font-semibold">Senior Software Engineer</span> specializing in{' '}
            <span className="text-blue-400 font-semibold">Machine Learning and Artificial Intelligence</span> with extensive 
            experience in designing and implementing AI-powered solutions. Currently working at{' '}
            <span className="text-purple-400 font-semibold">IQVIA</span>, I specialize in GenAI, 
            Large Language Models (LLMs) and multi-agentic orchestration systems.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            My expertise spans across fine-tuning and deploying Foundation Models, 
            building AI assistants and leading cross-functional teams to deliver innovative products. 
            I have a strong background in machine learning, deep learning, and cloud platforms.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            With a Master's degree in Computer Science & Engineering from{' '}
            <span className="text-blue-400">Rajshahi University of Engineering & Technology</span>, 
            I combine academic excellence with practical industry experience to solve complex 
            business challenges through AI and machine learning.
          </p>
        </div>
      </motion.div>
    </section>
  )
}

