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
            I am an <span className="text-blue-400 font-semibold">AI/ML engineer</span> with 5+ years of
            experience in GenAI, LLM agents and production ML. I work as a Senior AI/ML Engineer (SDE 3) at{' '}
            <span className="text-purple-400 font-semibold">IQVIA</span>, where I build multi-agent systems,
            data agents and RAG, and run them in production on AWS.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            Recent projects include a real-time voice AI that runs about 8,000 sessions a month, and a fleet of
            Claude Code agents that I am moving from Mac minis to Kubernetes. Before IQVIA I spent two and a half years
            at Brain Station 23, where I went from trainee to Software Engineer-2 and led AI/ML projects.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            I am doing an M.Sc in Computer Science and Engineering at{' '}
            <span className="text-blue-400">Rajshahi University of Engineering & Technology</span>. My coursework
            is done, and a paper from my thesis work on LLMs and knowledge graphs was published at NORA 2026, a
            workshop at AACL-IJCNLP 2026.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
