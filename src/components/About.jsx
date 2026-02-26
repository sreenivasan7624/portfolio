import { motion } from 'framer-motion';
import { Server, Code2, BrainCircuit, Target } from 'lucide-react';

const specializations = [
    {
        icon: <Server size={24} className="text-blue-500" />,
        title: 'Backend Development',
        description: 'Building robust, scalable server-side applications using Java, Spring Boot, and RESTful APIs.'
    },
    {
        icon: <BrainCircuit size={24} className="text-indigo-500" />,
        title: 'Artificial Intelligence',
        description: 'Creating innovative AI models using computer vision and natural language processing techniques.'
    },
    {
        icon: <Code2 size={24} className="text-emerald-500" />,
        title: 'Full Stack Integration',
        description: 'Connecting seamless frontend interfaces with powerful databases like MySQL and MongoDB.'
    }
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
            <div className="container mx-auto px-6">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-blue-600 dark:text-blue-400 font-semibold mb-2 tracking-wide uppercase text-sm"
                    >
                        Discover
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        About Me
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

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Biography & Objective */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                            Passionate about building impactful software.
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-lg">
                            I am a driven B.E. Computer Science & Engineering student at Jai Shriram Engineering College. I specialize in bridging the gap between intelligent algorithms and solid backend architecture.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            My journey involves constant learning—from building full-stack CRUD applications with Spring Boot and React to developing real-time AI computer vision models. I am adept at collaborating on projects that improve processes and foster technical innovation.
                        </p>

                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                            <div className="flex items-start gap-4">
                                <Target size={28} className="text-blue-500 shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">Career Objective</h4>
                                    <p className="text-slate-600 dark:text-slate-400 m-0">
                                        To leverage my strong foundation in full stack development and artificial intelligence in a dynamic role where I can build scalable systems, solve complex problems, and deliver high-quality solutions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Specializations */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid gap-6"
                    >
                        {specializations.map((spec, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex gap-4 items-start"
                            >
                                <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl">
                                    {spec.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">{spec.title}</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{spec.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
