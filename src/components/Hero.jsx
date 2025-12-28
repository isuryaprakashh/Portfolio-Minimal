import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Mail, Smartphone, FileText } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6 lg:px-20 bg-white">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-50"
                />
                <motion.div
                    animate={{ x: [0, -100, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full z-10 text-center lg:text-left"
            >
                <motion.p
                    className="text-lg lg:text-xl font-medium text-gray-600 mb-6 tracking-tight"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    👋 Hi, I’m <span className="text-black font-bold text-2xl lg:text-4xl">Surya Prakash</span>
                </motion.p>

                <motion.h1
                    className="text-5xl lg:text-8xl font-bold text-gray-900 leading-[1.05] tracking-tighter mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Building scalable, <br className="hidden lg:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-blue-600 animate-gradient">
                        intelligent products.
                    </span>
                </motion.h1>

                <motion.p
                    className="text-lg lg:text-2xl text-gray-500 max-w-2xl mb-10 mx-auto lg:mx-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                >
                    A full-stack developer driven by curiosity, exploring AI tools, and crafting minimal, user-centric digital experiences.
                </motion.p>

                <motion.div
                    className="flex flex-wrap gap-4 justify-center lg:justify-start"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                >
                    <a href="#contact" className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
                        Contact Me <Mail size={18} />
                    </a>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-gray-100 text-black rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
                        Resume <FileText size={18} />
                    </a>
                    <a href="https://github.com/isuryaprakashh" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-gray-100 text-black rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center gap-2">
                        GitHub <Github size={18} />
                    </a>
                </motion.div>
            </motion.div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ArrowDown size={24} />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
