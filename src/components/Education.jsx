import React from 'react';
import { motion } from 'framer-motion';

const education = [
    {
        institution: "KL University",
        degree: "B.Tech in Computer Science and Engineering",
        period: "2023 – 2027",
        description: "Pursuing technology, exploring AI, and building scalable applications."
    },
    {
        institution: "Viswasai Junior College",
        degree: "Intermediate (MPC)",
        period: "2021 – 2023",
        description: "Foundation in Mathematics, Physics, and Chemistry."
    },
    {
        institution: "Dr. Kishore's Ratnam EM High School",
        degree: "Secondary School Certificate",
        period: "2020 – 2021",
        description: "Early education and foundational studies."
    }
];

const certifications = [
    { name: "MongoDB Associate Developer", issuer: "MongoDB", date: "May 2025" },
    { name: "Salesforce Certified AI Associate", issuer: "Salesforce", date: "Oct 2024" },
    { name: "Programming in Java", issuer: "NPTEL", date: "Apr 2024" },
];

const Education = () => {
    return (
        <section className="py-20 px-6 lg:px-20 bg-gray-50">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Education Column */}
                <div>
                    <motion.h2
                        className="text-3xl font-bold mb-10 tracking-tighter"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        Education
                    </motion.h2>
                    <div className="space-y-12 border-l-2 border-gray-200 ml-3 pl-8 relative">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="relative"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-black"></span>
                                <span className="text-sm text-gray-400 font-mono mb-1 block">{edu.period}</span>
                                <h3 className="text-xl font-bold text-gray-900">{edu.institution}</h3>
                                <p className="text-gray-600 font-medium mb-2">{edu.degree}</p>
                                <p className="text-gray-500 text-sm">{edu.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certifications Column */}
                <div>
                    <motion.h2
                        className="text-3xl font-bold mb-10 tracking-tighter"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        Certifications
                    </motion.h2>
                    <div className="grid gap-6">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div>
                                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                                    <p className="text-sm text-gray-500">{cert.issuer}</p>
                                </div>
                                <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
                                    {cert.date}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Education;
