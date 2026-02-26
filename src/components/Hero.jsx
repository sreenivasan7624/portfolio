import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl -z-10 animate-blob"></div>
            <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-slate-300/30 dark:bg-slate-700/20 rounded-full blur-3xl -z-10 animate-pulse animation-delay-2000"></div>

            <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex-1 text-center md:text-left z-10"
                >
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-blue-600 dark:text-blue-400 font-semibold mb-4 tracking-wide uppercase text-sm"
                    >
                        Computer Science Engineering Student
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight"
                    >
                        Sreenivasan S
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-6"
                    >
                        Backend Developer <span className="text-slate-400 dark:text-slate-600 mx-2">|</span> Java <span className="text-slate-400 dark:text-slate-600 mx-2">|</span> AI Enthusiast
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed"
                    >
                        Driven Computer Science Engineering student with expertise in full stack development and artificial intelligence. Committed to leveraging advanced technical skills to deliver high-quality, innovative solutions.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
                    >
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="group cursor-pointer flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-8 py-3.5 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 px-8 py-3.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md w-full sm:w-auto"
                        >
                            Download Resume
                            <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </motion.div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex-1 flex justify-center md:justify-end z-10 relative"
                >
                    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
                        {/* Adding the profile photo. The user will need to place their photo in the public folder named profile.jpg */}
                        <img
                            src="/profile.jpg"
                            alt="Sreenivasan S"
                            className="w-full h-full object-cover rounded-full"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://ui-avatars.com/api/?name=Sreenivasan+S&size=512&background=0f172a&color=fff";
                            }}
                        />
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
                            <span className="text-3xl" role="img" aria-label="code">💻</span>
                        </div>
                        <div className="absolute -top-4 -left-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
                            <span className="text-3xl" role="img" aria-label="ai">🤖</span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
