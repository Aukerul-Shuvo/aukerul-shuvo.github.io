'use client'

import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'

type Project = {
  name: string
  technologies: string[]
  points: string[]
  link?: string
}

const recentProjects: Project[] = [
  {
    name: 'Real-time Voice AI for Language Assessment',
    technologies: ['Python', 'FastAPI', 'OpenAI Realtime API', 'LiveKit', 'Amazon Bedrock', 'AWS ECS', 'RDS', 'SQS'],
    points: [
      'Built a voice agent that interviews candidates and scores their speaking on the CEFR scale.',
      'Took it from PoC to production on AWS, with LiveKit for real-time audio.',
      'Runs about 8,000 sessions a month, with capacity for 600 concurrent sessions (load-tested).',
      'Fleet-aware admission control cut p90 time to first audio from 397 s to 5.6 s at 300 concurrent.',
      'Made a second, Bedrock-based speaking API 5.5x faster to first audio with hedged LLM calls.'
    ]
  },
  {
    name: 'AI Agent Platform for Accounting Firms',
    technologies: ['Claude Code', 'Claude Agent SDK', 'MCP', 'Docker', 'Kubernetes', 'TypeScript'],
    points: [
      'Leading the move of a tax-prep Claude Code agent fleet from Mac minis to Kubernetes.',
      'Built the worker image, graceful shutdown, job-claim filters and pod failover for the fleet.',
      'Ran the qualifier, preparer and reviewer agents end to end from containers against production.',
      'Led the design of custom pipelines that parse tax documents and forms securely and accurately.',
      'Set up a Claude Agent SDK server with custom skills, tools and a Google Drive MCP server.',
      'Audited an LLM agent system for prompt injection and data-integrity risks, and reported 56 issues.'
    ]
  },
  {
    name: 'Explainable Multi-Agent Reinforcement Learning (research collaboration)',
    technologies: ['Python', 'PyTorch', 'MADDPG', 'MAPPO', 'PettingZoo', 'Cytoscape.js'],
    points: [
      'Extending the xSRL explanation framework (arXiv 2412.19311) from single-agent to multi-agent RL.',
      'Used goal-alignment attention to show which teammates drive each agent\'s decisions.',
      'Added CraftWorld and MPE Simple Spread environments, and built an interactive explanation viewer.',
      'Built an LLM question-answering benchmark to test how useful the explanations are.'
    ]
  },
  {
    name: 'BD-AgriKG: Knowledge Graph and Bilingual Text2Cypher Benchmark',
    technologies: ['Python', 'Neo4j', 'Cypher', 'LLMs'],
    points: [
      'Built a knowledge graph of crop suitability and productivity from 5 government data sources for all 64 districts of Bangladesh.',
      'Wrote a 460-question English and Bangla Text2Cypher benchmark and evaluated 7 LLMs on it.',
      'Published at NORA 2026, a workshop at AACL-IJCNLP 2026 (ACL Anthology 2026.nora-1.6).'
    ],
    link: 'https://github.com/Aukerul-Shuvo/BD-AgriKG'
  }
]

const earlierProjects: Project[] = [
  {
    name: 'Legal Case Narrative Generation and Review',
    technologies: ['Python', 'Flask', 'LLMs'],
    points: [
      'Built an LLM tool for a legal-tech product that drafts case narratives from case details and reviews them for accuracy.',
      'Served it to the existing product through Flask APIs.'
    ]
  },
  {
    name: 'Multilingual Keyword Generation for Car Manuals',
    technologies: ['Python', 'Flask', 'BeautifulSoup', 'Azure OpenAI'],
    points: [
      'Generated SEO keywords for every page of 1,600-page owner manuals in 21 languages.',
      'Batch processing and language detection brought a full manual under 2 minutes.'
    ]
  },
  {
    name: 'e-KYC for a Local Bank',
    technologies: ['TensorFlow', 'Keras', 'YOLOv5', 'OpenCV', 'Tesseract', 'Flask'],
    points: [
      'Built face verification and national ID OCR for paperless account opening.',
      'Served the models through Flask REST APIs and improved their accuracy and speed.'
    ]
  },
  {
    name: 'Holter ECG Analysis',
    technologies: ['Python', 'PyTorch', 'PyEDFlib', 'MongoDB', 'AWS'],
    points: [
      'Analysed Holter recordings in EDF format with ML models and turned the results into ECG reports for doctors.'
    ]
  }
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      className="card group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="text-xl font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
          {project.name}
        </h3>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="text-gray-400 hover:text-blue-400 transition-colors shrink-0 mt-1"
          >
            <FaGithub size={20} />
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="list-disc list-outside pl-5 space-y-2 text-gray-300">
        {project.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Projects
        </h2>
        <h3 className="text-2xl font-semibold text-gray-200 mb-6">Recent Projects and Research</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {recentProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
        <h3 className="text-2xl font-semibold text-gray-200 mb-6">Earlier Work at Brain Station 23</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {earlierProjects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
