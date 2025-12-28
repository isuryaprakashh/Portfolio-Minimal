import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = React.useState({
        name: "",
        email: "",
        message: "",
    });
    const [errors, setErrors] = React.useState({});
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitStatus, setSubmitStatus] = React.useState(null);

    const validateForm = () => {
        const newErrors = {};
        if (formData.name.trim().length < 2) {
            newErrors.name = "Name must be at least 2 characters long";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (formData.message.trim().length < 10) {
            newErrors.message = "Message must be at least 10 characters long";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const form = e.target;
            const data = new FormData(form);
            data.append("access_key", "54964161-b264-49f5-a841-40d1d72f878e");

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: data,
            });

            const result = await response.json();

            if (result.success) {
                setSubmitStatus({ type: 'success', message: "Message sent! I'll get back to you soon." });
                setFormData({ name: "", email: "", message: "" });
            } else {
                setSubmitStatus({ type: 'error', message: result.message || "Failed to send message." });
            }
        } catch (error) {
            setSubmitStatus({ type: 'error', message: "Failed to send message. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    return (
        <section id="contact" className="pt-24 pb-40 px-6 lg:px-20 bg-black text-white relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900 rounded-full blur-[100px] opacity-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900 rounded-full blur-[100px] opacity-20 pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        className="text-4xl lg:text-6xl font-bold mb-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Let’s Work Together
                    </motion.h2>

                    <motion.p
                        className="text-xl text-gray-400 max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        I’m currently open to internships and collaborations. Send me a message or reach out directly.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="w-full"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full bg-white/5 border ${errors.name ? "border-red-500" : "border-white/10"} rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors`}
                                />
                                {errors.name && <p className="text-sm text-red-400">{errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full bg-white/5 border ${errors.email ? "border-red-500" : "border-white/10"} rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors`}
                                />
                                {errors.email && <p className="text-sm text-red-400">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-300">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="How can I help you?"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={`w-full bg-white/5 border ${errors.message ? "border-red-500" : "border-white/10"} rounded-3xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none`}
                                />
                                {errors.message && <p className="text-sm text-red-400">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-white text-black font-semibold py-4 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </button>

                            {submitStatus && (
                                <div className={`p-4 rounded-lg bg-opacity-20 ${submitStatus.type === 'success' ? 'bg-green-500 text-green-200' : 'bg-red-500 text-red-200'}`}>
                                    {submitStatus.message}
                                </div>
                            )}
                        </form>
                    </motion.div>

                    {/* Contact Info / Socials */}
                    <div className="flex flex-col gap-6 justify-center h-full">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-4 w-full">
                                <div className="h-px bg-white/10 flex-grow" />
                                <span className="text-gray-500 font-medium text-sm">OR</span>
                                <div className="h-px bg-white/10 flex-grow" />
                            </div>

                            <div className="flex flex-col gap-4">
                                <a href="mailto:isurya2005@gmail.com" className="flex items-center gap-4 bg-white/10 backdrop-blur-sm px-8 py-5 rounded-full hover:bg-white hover:text-black transition-all group border border-white/5">
                                    <Mail className="group-hover:scale-110 transition-transform" />
                                    <span className="font-medium text-lg">isurya2005@gmail.com</span>
                                </a>

                                <a href="tel:+91953355189" className="flex items-center gap-4 bg-white/10 backdrop-blur-sm px-8 py-5 rounded-full hover:bg-white hover:text-black transition-all group border border-white/5">
                                    <Phone className="group-hover:scale-110 transition-transform" />
                                    <span className="font-medium text-lg">+91 9533551895</span>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.footer
                    className="mt-24 pt-8 border-t border-white/10 flex justify-center items-center text-gray-500 text-sm"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    <p>© 2025 Surya Prakash. All rights reserved.</p>
                </motion.footer>
            </div>
        </section>
    );
};

export default Contact;
