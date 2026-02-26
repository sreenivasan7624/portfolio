import { motion } from 'framer-motion';
import { Code, Database, Server, GitBranch, Cpu, Terminal } from 'lucide-react';

const skillCategories = [
    {
        title: 'Programming Languages',
        icon: <Code size={24} className="text-blue-500" />,
        skills: ['Java', 'Python', 'JavaScript', 'HTML5', 'CSS3']
    },
    {
        title: 'Backend Frameworks',
        icon: <Server size={24} className="text-emerald-500" />,
        skills: ['Spring Boot', 'REST APIs', 'Node.js']
    },
    {
        title: 'Databases',
        icon: <Database size={24} className="text-indigo-500" />,
        skills: ['MySQL', 'MongoDB', 'PostgreSQL']
    },
    {
        title: 'AI & Machine Learning',
        icon: <Cpu size={24} className="text-purple-500" />,
        skills: ['Computer Vision', 'NLP (TF-IDF)', 'Logistic Regression', 'TensorFlow']
    },
    {
        title: 'DevOps & Tools',
        icon: <GitBranch size={24} className="text-orange-500" />,
        skills: ['Git', 'Docker', 'Jenkins', 'Azure DevOps']
    },
    {
        title: 'Frontend Libraries',
        icon: <Terminal size={24} className="text-pink-500" />,
        skills: ['React.js', 'Tailwind CSS', 'Framer Motion']
    }
];

export default function Skills() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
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
                        Capabilities
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        Technical Skills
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

                {/* Skills Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl group-hover:scale-110 transition-transform">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
                            </div>

                            <ul className="space-y-3">
                                {category.skills.map((skill, skillIndex) => (
                                    <li key={skillIndex} className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                        <span className="text-slate-600 dark:text-slate-300 font-medium">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
