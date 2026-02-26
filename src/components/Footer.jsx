import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-scroll';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <Link
                            to="home"
                            smooth={true}
                            duration={500}
                            className="text-2xl font-bold tracking-tighter cursor-pointer text-slate-900 dark:text-white flex items-center"
                        >
                            Sreenivasan<span className="text-blue-600 dark:text-blue-500">.</span>
                        </Link>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            Computer Science Engineering Student & Full Stack Developer
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <a
                            href="mailto:sreenivasan7624@gmail.com"
                            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            aria-label="Email"
                        >
                            <Mail size={24} />
                        </a>
                        <a
                            href="https://linkedin.com/in/sreenivasancbe"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={24} />
                        </a>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                    <p>&copy; {currentYear} Sreenivasan S. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Designed & Built with React & Tailwind CSS</p>
                </div>
            </div>
        </footer>
    );
}
