import { motion } from 'framer-motion';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

const projects = [
    {
        title: 'Employee Database Management System',
        description: 'Developed a comprehensive full-stack CRUD application for managing employee data efficiently. Implemented robust features for seamless adding, updating, and tracking of employee details.',
        tech: ['React.js', 'Spring Boot', 'MySQL', 'Java'],
        github: 'https://github.com',
        demo: null,
        highlight: 'Full Stack',
    },
    {
        title: 'Ocular Mouse Manipulation',
        description: 'Built an advanced AI model leveraging computer vision for real-time eye movement tracking to control the cursor. Applied machine learning techniques to ensure smooth interaction and high tracking accuracy.',
        tech: ['Python', 'Computer Vision', 'Machine Learning'],
        github: 'https://github.com',
        demo: null,
        highlight: 'AI / CV',
    },
    {
        title: 'Sign Language Translator',
        description: 'Created an accessible AI solution to translate sign language into text, assisting hearing-impaired individuals. Implemented NLP techniques including TF-IDF and logistic regression for accurate content classification.',
        tech: ['Python', 'NLP', 'Machine Learning', 'TF-IDF'],
        github: 'https://github.com',
        demo: null,
        highlight: 'AI / NLP',
    },
    {
        title: 'Fake News Detection Model',
        description: 'Engineered a highly efficient machine learning model dedicated to detecting and classifying fake news from large CSV datasets, significantly increasing detection accuracy.',
        tech: ['Python', 'Machine Learning', 'Data Science'],
        github: 'https://github.com',
        demo: null,
        highlight: 'Machine Learning',
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-blue-600 dark:text-blue-400 font-semibold mb-2 tracking-wide uppercase text-sm"
                    >
                        Portfolio
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        Featured Projects
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-24 h-1 bg-slate-200 dark:bg-slate-700 mx-auto rounded-full overflow-hidden"
                    >
                        <div className="w-1/2 h-full bg-blue-500 rounded-full"></div>
                    </motion.div>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full relative overflow-hidden"
                        >
                            {/* Highlight Badge */}
                            <div className="absolute top-6 right-6 px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full">
                                {project.highlight}
                            </div>

                            <div className="mb-6">
                                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-900/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-all">
                                    <FolderGit2 size={28} className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 pr-20 leading-tight">
                                    {project.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                                    {project.description}
                                </p>
                            </div>

                            {/* Technologies */}
                            <ul className="flex flex-wrap gap-2 mb-8 mt-auto">
                                {project.tech.map((tech, techIndex) => (
                                    <li
                                        key={techIndex}
                                        className="px-3 py-1 bg-slate-100 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-lg"
                                    >
                                        {tech}
                                    </li>
                                ))}
                            </ul>

                            {/* Links */}
                            <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-slate-700">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                                    >
                                        <Github size={20} />
                                        <span>View Code</span>
                                    </a>
                                )}
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors ml-4"
                                    >
                                        <ExternalLink size={20} />
                                        <span>Live Demo</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
