import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Briefcase, Mail, FileText } from 'lucide-react';
import { Link } from 'react-scroll';

const navItems = [
    { name: 'Home', to: 'hero', icon: Home },
    { name: 'Skills', to: 'skills', icon: User },
    { name: 'Projects', to: 'projects', icon: Briefcase },
    { name: 'Contact', to: 'contact', icon: Mail },
];

const FloatingNavbar = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 px-6 py-3 bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20 rounded-full"
            >
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.to}
                        smooth={true}
                        duration={400}
                        className="p-3 rounded-full hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer transition-colors relative group"
                        activeClass="bg-white/10 text-white"
                        spy={true}
                    >
                        <item.icon size={20} />
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white text-black text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {item.name}
                        </span>
                    </Link>
                ))}
            </motion.div>
        </div>
    );
};

export default FloatingNavbar;
