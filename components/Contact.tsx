'use client'

import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">
          Get In Touch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold text-blue-400 mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <motion.a
                href="mailto:aukerulmoin@gmail.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaEnvelope className="text-blue-400" />
                <span>aukerulmoin@gmail.com</span>
              </motion.a>
              <motion.a
                href="tel:+8801718420714"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaPhone className="text-blue-400" />
                <span>+8801718420714</span>
              </motion.a>
              <div className="flex items-start space-x-3 text-gray-300">
                <FaMapMarkerAlt className="text-blue-400 mt-1" />
                <span>44, Ershadullah Road, Shonir Akhra, Dhaka-1236</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold text-blue-400 mb-6">
              Connect With Me
            </h3>
            <div className="space-y-4">
              <motion.a
                href="https://linkedin.com/in/aukerul-moin-shuvo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaLinkedin className="text-blue-400 text-xl" />
                <span>LinkedIn Profile</span>
              </motion.a>
              <motion.a
                href="https://github.com/aukerul-shuvo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaGithub className="text-blue-400 text-xl" />
                <span>GitHub Profile</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} Md. Aukerul Moin Shuvo. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

