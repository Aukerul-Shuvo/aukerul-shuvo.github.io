'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    period: 'April 2024 - Present',
    title: 'Software Development Engineer 3 | Sr. Machine Learning Engineer',
    company: 'IQVIA, Dhaka',
    description: [
      'Designed & improved IQVIA Agentic AI Assistant',
      'Implemented multi-agentic orchestration',
      'Fine-tuned & deployed Foundation Models (Llama 2, Llama 3)',
      'Led communication for product requirements with clients',
      'Managed collaboration for successful product delivery'
    ],
    technologies: ['GenAI', 'RAG', 'Agents', 'LangChain', 'LangGraph', 'AI Assistant Architecture', 'MCP', 'A2A', 'LLMOps', 'AWS']
  },
  {
    period: 'January 2024 - April 2024',
    title: 'Software Engineer-2 | ML Engineer',
    company: 'BRAIN STATION 23 PLC., Dhaka',
    description: [
      'Managed projects with cross-functional teams and clients to design, implement, and deploy features',
      'Practiced Scrum methodologies throughout the project lifecycle',
      'Designed Proof of Concepts (POCs), ML Workflows to address specific business challenges',
      'Led ML R&D with a focus on generative AI'
    ],
    technologies: ['GenAI', 'RAG', 'Agents', 'LangChain', 'LangGraph', 'AI Assistant Architecture', 'MCP', 'A2A', 'LLMOps', 'AWS']
  },
  {
    period: 'July 2023 - December 2023',
    title: 'Software Engineer-1 | ML Engineer',
    company: 'BRAIN STATION 23 PLC., Dhaka',
    description: [
      'Designed Proof of Concepts (POCs), ML Workflows to address specific business challenges',
      'Conducted ML R&D with a focus on generative AI',
      'Leveraged Large Language Models (LLMs) to tackle natural language tasks while reducing cost & response time',
      'Implemented Graph Database to represent complex relations between entities for better insight'
    ],
    technologies: ['Leadership & Management', 'GenAI', 'AI based Solution Design']
  },
  {
    period: 'October 2022 - June 2023',
    title: 'Associate Software Engineer-2 | ML Engineer',
    company: 'BRAIN STATION 23 PLC., Dhaka',
    description: [
      'Conduct ML R&D with a focus on generative AI',
      'Experienced in POC design, ML workflows and pipelines',
      'Experienced in creating APIs for ML models'
    ],
    technologies: ['LLMs', 'LangChain', 'LlamaIndex', 'Generative AI', 'GPT', 'GANs', 'Prompt Engineering', 'Neo4j']
  },
  {
    period: 'March 2022 - September 2022',
    title: 'Associate Software Engineer-1 | ML Developer',
    company: 'BRAIN STATION 23 PLC., Dhaka',
    description: [
      'Conducted analysis on various datasets and implemented machine learning models',
      'Developed Generative Adversarial Networks (GANs) for synthetic data generation',
      'Created web-based machine learning solutions using React and NodeJS',
      'Containerized applications and deployed them on the cloud platforms',
      'Obtained Alteryx Certification'
    ],
    technologies: ['Generative AI', 'GPT', 'Prompt Engineering', 'Machine Learning', 'Flask', 'Cloud Computing']
  },
  {
    period: 'November 2021 - February 2022',
    title: 'Software Engineer Trainee',
    company: 'R&D Lab, BRAIN STATION 23 PLC., Dhaka',
    description: [
      'Utilized machine learning and deep learning algorithms with a focus on computer vision',
      'Conducted data preprocessing and cleaning tasks',
      'Built predictive models using machine learning algorithms',
      'Analyzed and interpreted complex data sets',
      'Fine-tuned pre-trained models on collected datasets to address specific tasks',
      'Gathered and analyzed data, as well as visualized different datasets'
    ],
    technologies: ['GANs', 'TensorFlow', 'PyTorch', 'React', 'NodeJS']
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
              key={index}
              className="card relative pl-8 border-l-4 border-blue-500"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full" />
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-blue-400 mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-purple-400 mb-1">{exp.company}</p>
                  <p className="text-sm text-gray-400">{exp.period}</p>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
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

