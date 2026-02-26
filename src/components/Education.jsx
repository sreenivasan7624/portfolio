import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
    {
        degree: 'B.E. Computer Science & Engineering',
        institution: 'Jai Shriram Engineering College',
        period: '2022 - 2026',
        description: 'Focusing on full-stack development, artificial intelligence, and software engineering principles.'
    },
    {
        degree: 'Higher Secondary School',
        institution: 'PSG Sarvajana Matric Higher Secondary School',
        period: '2021 - 2022',
        description: 'Completed higher secondary education with a strong foundation in computer science and mathematics.'
    },
    {
        degree: 'High School',
        institution: 'CMS Vidya Mandir Matric Higher Secondary School',
        period: '2020',
        description: 'Completed high school education with distinction.'
    }
];

const certifications = [
    { name: 'Artificial Intelligence', issuer: 'Rinex (Skill India)', type: 'Certification' },
    { name: 'AWS (Amazon Web Services)', issuer: 'Forage', type: 'Certification' },
    { name: 'React Based Training (Build your First App)', issuer: 'Altalya Solutions Pvt Ltd', type: 'Workshop' },
    { name: 'Webcraft Based Training', issuer: 'Altalya Solutions Pvt Ltd', type: 'Workshop' },
    { name: 'Embedded Systems', issuer: 'EMGLITZ TECHNOLOGIES', type: 'Workshop' },
    { name: 'Data Visualization (Job Simulation)', issuer: 'TATA', type: 'Workshop' }
];

export default function Education() {
    return (
        <section id="experience" className="py-24 relative overflow-hidden">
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
                        Journey
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        Education & Certifications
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

                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Education Timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
                                <GraduationCap size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Education History</h3>
                        </div>

                        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800 before:hidden lg:before:block">
                            {education.map((edu, index) => (
                                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="absolute left-0 lg:left-1/2 w-4 h-4 bg-blue-500 border-4 border-white dark:border-slate-900 rounded-full -translate-x-[11px] lg:-translate-x-1/2 mt-1.5 hidden lg:block"></div>

                                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all ml-12 lg:ml-0 lg:w-[calc(50%-2.5rem)] lg:group-even:-ml-[calc(50%-2.5rem)] relative w-full">
                                        {/* Arrow for large screens */}
                                        <div className="hidden lg:block absolute top-6 -left-3 w-3 h-3 bg-white dark:bg-slate-800 border-t border-l border-slate-100 dark:border-slate-700 rotate-[-45deg] group-even:-right-3 group-even:left-auto group-even:border-t-0 group-even:border-l-0 group-even:border-b group-even:border-r"></div>

                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                                                {edu.period}
                                            </span>
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {edu.degree}
                                        </h4>
                                        <span className="block text-slate-600 dark:text-slate-400 font-medium mb-3">
                                            {edu.institution}
                                        </span>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                            {edu.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications and Workshops */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                                <Award size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Certifications & Workshops</h3>
                        </div>

                        <div className="grid gap-4">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4 transition-all"
                                >
                                    <div className={`p-3 rounded-xl flex-shrink-0 ${cert.type === 'Certification' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'}`}>
                                        {cert.type === 'Certification' ? <Award size={20} /> : <BookOpen size={20} />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white leading-tight mb-1">{cert.name}</h4>
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{cert.issuer}</span>
                                    </div>
                                    <div className="ml-auto flex-shrink-0">
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-md">
                                            {cert.type}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
