'use client'

import { motion } from 'framer-motion'

type Experience = {
  period: string
  title: string
  company: string
  note?: string
  steps?: { title: string; period: string }[]
  description: string[]
  technologies: string[]
}

const experiences: Experience[] = [
  {
    period: 'April 2024 - Present',
    title: 'Senior AI/ML Engineer (SDE 3)',
    company: 'IQVIA, Dhaka',
    description: [
      'Designed and improved IQVIA\'s agentic AI assistant, from architecture to production on AWS',
      'Built a LangGraph agent swarm where a supervisor fans tasks out to parallel specialist agents',
      'Built data agents that query large healthcare datasets and summarize results for business users',
      'Connected agents to internal tools and data through MCP servers, and to each other with A2A',
      'Fine-tuned and deployed small LLMs for domain tasks where large models were too slow or costly',
      'Set up RAG and LLMOps for the assistant, with eval sets, tracing, and cost and latency monitoring',
      'Worked with clients on requirements and led delivery with cross-functional teams'
    ],
    technologies: ['LangGraph', 'LangChain', 'Agents', 'MCP', 'A2A', 'RAG', 'LLMOps', 'SLM fine-tuning', 'AWS']
  },
  {
    period: 'November 2021 - April 2024',
    title: 'Software Engineer-2, Machine Learning',
    company: 'Brain Station 23 PLC, Dhaka',
    note: 'Promoted 4 times in 26 months, from Trainee to Software Engineer-2.',
    steps: [
      { title: 'Software Engineer-2', period: 'Jan 2024 - Apr 2024' },
      { title: 'Software Engineer-1', period: 'Jul 2023 - Dec 2023' },
      { title: 'Associate Software Engineer-2', period: 'Oct 2022 - Jun 2023' },
      { title: 'Associate Software Engineer-1', period: 'Mar 2022 - Sep 2022' },
      { title: 'Software Engineer Trainee, R&D Lab', period: 'Nov 2021 - Feb 2022' }
    ],
    description: [
      'Led AI/ML projects from client requirements to deployment, with cross-functional teams in Scrum',
      'Built an LLM tool that drafts and reviews legal case narratives for a legal-tech product',
      'Shipped an LLM keyword generator for 1,600-page car manuals in 21 languages (under 2 min each)',
      'Developed face verification, ID OCR and e-KYC for a local bank (YOLOv5, OpenCV, Tesseract)',
      'Also worked on GAN synthetic data, Holter ECG analysis, YOLOv5 detection and Neo4j graphs'
    ],
    technologies: ['LLMs', 'LangChain', 'Azure OpenAI', 'PyTorch', 'TensorFlow', 'YOLOv5', 'OpenCV', 'GANs', 'Neo4j', 'Flask']
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Professional Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              className="card relative pl-8 border-l-4 border-blue-500"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full" />
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-blue-400 mb-2">
                  {exp.title}
                </h3>
                <p className="text-lg text-purple-400 mb-1">{exp.company}</p>
                <p className="text-sm text-gray-400">{exp.period}</p>
                {exp.note && (
                  <p className="text-sm text-gray-400 italic mt-2">{exp.note}</p>
                )}
              </div>
              {exp.steps && (
                <div className="flex flex-wrap gap-x-6 gap-y-1 mb-4 text-sm">
                  {exp.steps.map((step) => (
                    <span key={step.title} className="text-gray-400">
                      <span className="text-gray-200">{step.title}</span>{' '}
                      <span className="text-gray-500">({step.period})</span>
                    </span>
                  ))}
                </div>
              )}
              <ul className="list-disc list-outside pl-5 space-y-2 text-gray-300 mb-4">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs border border-purple-500/30"
                  >
                    {tech}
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
