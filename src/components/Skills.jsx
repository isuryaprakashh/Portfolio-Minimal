import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    { category: "Languages", items: ["Java", "C", "JavaScript", "Python"] },
    { category: "Frameworks", items: ["React.js", "Django", "Flask", "Spring Boot"] },
    { category: "Databases", items: ["MySQL", "SQLite3", "MongoDB"] },
    { category: "Tools & DevOps", items: ["Docker", "Kubernetes", "Git", "Jenkins", "Figma"] },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const Skills = () => {
    return (
        <section className="py-20 px-6 lg:px-20 bg-gray-50 from-gray-50 to-white">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-3xl lg:text-4xl font-bold mb-16 text-center lg:text-left tracking-tighter"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Technical Skills
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillsData.map((bucket, index) => (
                        <motion.div
                            key={index}
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:border-orange-500/20 transition-all duration-300 hover:-translate-y-1 group h-full"
                        >
                            <h3 className="text-xl font-bold mb-6 tracking-tight text-gray-900 group-hover:text-orange-600 transition-colors flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                {bucket.category}
                            </h3>
                            <div className="flex flex-wrap gap-2.5">
                                {bucket.items.map((skill, idx) => (
                                    <motion.span
                                        key={idx}
                                        variants={item}
                                        className="px-4 py-2 bg-gray-50 text-gray-600 text-sm rounded-full font-medium border border-transparent hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
