import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

import astheticaImg from '../assets/projects/asthetica.png';
import propertySalesImg from '../assets/projects/property-sales.png';
import aprameyaImg from '../assets/projects/aprameya.png';
import sceneClassificationImg from '../assets/projects/scene-classification.png';
import odinmailImg from '../assets/projects/odinmail.png';

const projects = [
    {
        title: "ASTHETICA",
        subtitle: "Online Art Gallery",
        date: "Dec 2024 – Feb 2025",
        stack: ["React.js", "Spring Boot", "MySQL", "Hibernate"],
        description: "A feature-rich platform enabling artists to showcase and sell artwork, with bidding and purchasing functionality.",
        github: "https://github.com/isuryaprakashh/Asthetica",
        live: "https://asthetica.vercel.app/",
        image: astheticaImg
    },
    {
        title: "Property Sales & Rental",
        subtitle: "Management System",
        date: "Jul 2024 – Dec 2024",
        stack: ["Django", "SQLite3", "HTML/CSS", "JS"],
        description: "Web-based platform for listing, searching, and managing property sales and rentals.",
        github: "https://github.com/isuryaprakashh/PS6",
        live: "https://psrm.pythonanywhere.com/",
        image: propertySalesImg
    },
    {
        title: "Aprameya",
        subtitle: "Club Management System",
        date: "Ongoing",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        description: "Centralized web application for managing club events, activities, and internal coordination.",
        live: "https://aprameya.kluniversity.me",
        image: aprameyaImg
    },
    {
        title: "Scene Classification",
        subtitle: "Image Recognition",
        date: "Deep Learning Project",
        stack: ["Python", "PyTorch", "Django"],
        description: "Automated scene classification using deep learning models trained on Kaggle datasets.",
        github: "https://github.com/isuryaprakashh/SceneClassification",
        image: sceneClassificationImg
    },
    {
        title: "ODINMAIL",
        subtitle: "AI Email Manager",
        date: "Hackathon Project",
        stack: ["AI", "Web Dev"],
        description: "AI-powered email management app that categorizes and drafts emails for productivity.",
        live: "https://www.odinmail.dev/",
        image: odinmailImg
    }
];

const Projects = () => {
    return (
        <section className="py-20 px-6 lg:px-20 bg-white">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl lg:text-6xl font-bold mb-20 tracking-tighter"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="group relative bg-white rounded-2xl p-1 hover:shadow-2xl hover:shadow-orange-500/20 border border-gray-100 hover:border-orange-500/30 transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="relative aspect-video overflow-hidden bg-gray-100 rounded-xl">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="object-cover w-full h-full"
                                    />
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-orange-600 transition-colors">{project.title}</h3>
                                                <ExternalLink size={18} className="text-gray-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                                            </div>
                                            <p className="text-sm font-semibold text-orange-600 tracking-wide uppercase bg-orange-50 px-3 py-1 rounded-full inline-block">{project.subtitle}</p>
                                        </div>
                                    </div>

                                    <p className="text-base text-gray-600 mb-6 leading-relaxed flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.stack.map((tech, i) => (
                                            <span key={i} className="text-xs font-medium px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg group-hover:bg-orange-50 group-hover:text-orange-700 transition-colors">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center py-2.5 px-4 rounded-full bg-gray-900 text-white font-medium text-sm hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 group/btn"
                                            >
                                                Live Demo
                                                <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center py-2.5 px-4 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-gray-900 hover:text-gray-900 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Github size={16} />
                                                Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
