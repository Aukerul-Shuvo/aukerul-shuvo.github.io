'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    name: 'LEADRS Probable Case Narrative Generation and Review Tool',
    technologies: ['Python', 'Flask', 'Large Language Models (LLMs)'],
    description: 'In the LEADRS project, my key contribution was enhancing the system\'s DUI/DWI case handling efficiency for Texas law enforcement. I developed an AI-driven tool for generating and reviewing probable cause narratives, which significantly eased the report writing workload. This tool, empowered by LLM technology, produces precise, legally sound narratives tailored to specific cases, marking a notable advancement in AI\'s application in legal reporting and law enforcement.',
    responsibility: 'As a Machine Learning Engineer, I spearheaded the development of an innovative feature for the LEADRS project, focusing on the generation and review of probable cause narratives using LLMs. My role involved integrating this feature with the existing LEADRS system through Flask APIs, leveraging LLMs for generating contextually accurate and legally compliant narratives. Additionally, I created a review tool for ensuring narrative accuracy and relevance, with a keen focus on legal and ethical data handling.'
  },
  {
    name: 'Maruboshi OM Keyword Generation',
    technologies: ['Python', 'Flask', 'BeautifulSoup', 'Azure Open AI'],
    description: 'The Maruboshi OM project is a keyword generation service for OM manuals in 21 different languages. Each OM manual consists of over 1600 pages, and our AI system efficiently generates keywords for each page to enhance car companies\' SEO efforts. With our system, complete OM manuals can be processed within 2 minutes, providing quick and valuable insights for search engine optimization.',
    responsibility: 'As an ML Engineer, I developed Flask APIs for Maruboshi OM, enabling multilingual keyword generation to optimize car companies\' SEO. Using BeautifulSoup and OpenAI LLM Models, I efficiently extracted meaningful content from each page, enhancing keyword extraction capabilities. Efficient data processing was ensured through batch processing, file handling, language detection, and Flask-CORS integration for secure data transmission across platforms.'
  },
  {
    name: 'MediLynq',
    technologies: ['Python', 'PyTorch', 'PyEDFlib', 'Machine Learning', 'MongoDB', 'React', 'Node', 'AWS'],
    description: 'MediLynq is a comprehensive Holter device management project that streamlines the delivery of these devices to healthcare institutions and patients. A crucial aspect of this project was analyzing the received Holter data (in EDF format), for which we employed advanced AI algorithms. The outcome of this analysis was translated into detailed and insightful ECG reports, providing critical health information to medical professionals and contributing to better patient care.',
    responsibility: 'In this project, I was involved in managing Holter devices, which are typically delivered to hospitals and patients. Key responsibilities included analyzing Holter data (in EDF format) using AI algorithms to generate insightful ECG reports.'
  },
  {
    name: 'DIGITAL INFLUENCER',
    technologies: ['NLP', 'GPT-2', 'Python', 'Generative AI', 'Deep Learning', 'React'],
    description: 'The Digital Influencer project harnessed the capabilities of Natural Language Processing (NLP), Generative AI, and GPT-2 to simulate human-like interactions on Twitter. It was designed to generate tweets reflecting current events, complete with relevant mentions, hashtags, numerical facts, emoticons and links. This project essentially aimed to automate the creation of engaging, topical, and contextually relevant social media content, enabling greater reach and interaction in the digital space.',
    responsibility: 'As an ML Engineer in this project, my tasks involved using Natural Language Processing and Generative AI techniques, particularly the GPT-2 model, to create a system capable of generating human-like tweet posts. These posts included mentions, hashtags, numerical facts, and links pertinent to recent events.'
  },
  {
    name: 'E-KYC (ELECTRONIC KNOW YOUR CUSTOMER)',
    technologies: ['TensorFlow', 'Keras', 'OpenCV', 'Tesseract', 'YOLOv5', 'Flask', 'React'],
    description: 'The e-KYC project, an online onboarding system for AB Bank, aimed to simplify and digitize the process of account creation. It offers a paperless registration process where users can verify their identity through automated procedures such as face verification and National Identification (NID) information verification.',
    responsibility: 'As an ML Engineer, my responsibilities included building REST APIs via Flask to serve deep learning model services (including Face Recognition, Verification, and NID Parsing OCR) to the client application. My role also involved improving the performance of these deep learning models.'
  },
  {
    name: 'DATA ANALYSIS AS A SERVICE IN RETAIL INDUSTRY',
    technologies: ['Python', 'Jupyter Notebook', 'Metabase', 'MySQL'],
    description: 'This project entailed offering Data Analysis as a Service (DAAS) for the retail industry. The work revolved around conducting various levels of analysis - Descriptive, Diagnostic, Predictive, and Prescriptive - on a retail industry dataset with over 550,000 records. The objective was to identify actionable insights to enhance efficiency and profitability in the retail sector.',
    responsibility: 'In the capacity of a Data Analyst, I executed Descriptive, Diagnostic, Predictive, and Prescriptive analytics on a dataset comprising 550K records in the retail sector.',
    link: 'https://github.com/Aukerul-Shuvo/DAAS_Retail'
  },
  {
    name: 'SENSE-23',
    technologies: ['Python', 'JavaScript', 'React', 'Yolov5', 'Deep Learning', 'AI'],
    description: 'The Sense-23 project served as a full-stack solution for product identification, enabling automation and precision in object recognition. My contributions as an ML Engineer included the development of an Image Generating Tool, Image Annotation Tool, and an Object Recognition model based on Machine Learning, harnessing techniques from Deep Learning and Computer Vision. This suite of tools and applications significantly enhanced product identification processes and accuracy.',
    responsibility: 'As an ML Engineer, I worked on a comprehensive solution for product identification that included the development of an Image Generating Tool, an Image Annotation Tool, and a Machine Learning Object Recognition model.'
  }
]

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="card group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                  {project.name}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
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
              
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-purple-400 mb-2">Technical Responsibility:</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{project.responsibility}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-purple-400 mb-2">Description:</h4>
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

