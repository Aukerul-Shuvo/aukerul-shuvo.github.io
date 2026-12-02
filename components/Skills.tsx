'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'GenAI and Agents',
    skills: ['LangGraph', 'LangChain', 'Claude Agent SDK', 'Claude Code', 'MCP', 'A2A', 'Amazon Bedrock', 'Bedrock AgentCore', 'Strands Agents', 'OpenAI', 'Azure OpenAI', 'RAG', 'GraphRAG', 'SLM fine-tuning']
  },
  {
    title: 'Voice AI',
    skills: ['OpenAI Realtime API', 'LiveKit', 'Amazon Transcribe', 'Amazon Polly']
  },
  {
    title: 'Machine Learning',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'XGBoost', 'YOLOv5', 'OpenCV', 'GANs']
  },
  {
    title: 'Backend and Cloud',
    skills: ['Python', 'TypeScript', 'FastAPI', 'Flask', 'Node.js', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP']
  },
  {
    title: 'Data',
    skills: ['Neo4j', 'MySQL', 'PostgreSQL', 'MongoDB', 'pandas', 'NumPy']
  },
  {
    title: 'Languages',
    skills: ['English (professional)', 'Bengali (native)']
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
          Skills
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
              whileHover={{ scale: 1.03, y: -5 }}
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
