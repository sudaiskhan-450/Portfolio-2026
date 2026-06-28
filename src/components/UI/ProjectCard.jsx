import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-black rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800"
    >
      <div className="h-48 bg-gray-300 dark:bg-gray-800"></div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-black dark:text-white mb-2">
          {project.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-3">
          {project.description}
        </p>

        <p className="text-sm text-blue-600 dark:text-blue-400 mb-4">
          {project.tech}
        </p>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-black active:scale-99 dark:text-white font-semibold hover:underline cursor-pointer"
        >
          View Project →
        </a>
      </div>
    </motion.div>
  )
}