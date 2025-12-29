
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

export default function Hero() {
    const badgeRef = useRef(null);
    const circleLeftRef = useRef(null);
    const circleRightRef = useRef(null);
    const [showResumeMenu, setShowResumeMenu] = useState(false);

    useEffect(() => {
        // GSAP animations for decorative circles
        gsap.to(circleLeftRef.current, {
            scale: 1.2,
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "linear"
        });

        gsap.to(circleRightRef.current, {
            scale: 1.1,
            rotation: -360,
            duration: 25,
            repeat: -1,
            ease: "linear"
        });

        // GSAP animation for badge pulse
        gsap.to(badgeRef.current, {
            scale: 1.05,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative">
                    <div
                        ref={circleLeftRef}
                        className="absolute -top-16 -left-16 w-48 h-48 bg-blue-50 dark:bg-gray-800 rounded-full opacity-50 hidden lg:block"
                    ></div>
                    <div className="relative z-10">
                        <motion.span
                            ref={badgeRef}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4"
                        >
                            Hot
                            <span className="ml-2">Available for Hire!</span>
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
                        >
                            I'm MD. Ashraful Islam
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mt-4 text-base text-gray-600 dark:text-gray-400"
                        >
                            Fullstack Developer specializing in MERN Stack (MongoDB, Express, React, Node.js). Passionate about building scalable web applications.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="mt-8 flex flex-wrap gap-4"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary text-white font-medium px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-colors"
                                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                            >
                                Hire Me
                            </motion.button>
                            <div className="relative inline-block text-left">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-background-light dark:bg-background-dark text-primary font-medium px-6 py-3 rounded-lg border border-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors flex items-center"
                                    onClick={() => setShowResumeMenu(!showResumeMenu)}
                                >
                                    Download CV
                                    <span className="material-icons-outlined text-xl ml-2">{showResumeMenu ? 'expand_less' : 'expand_more'}</span>
                                </motion.button>

                                {showResumeMenu && (
                                    <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                        <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                            <a
                                                href="/resume-frontend.pdf"
                                                download="MD_Ashraful_Islam_Frontend_Resume.pdf"
                                                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-primary"
                                                role="menuitem"
                                            >
                                                Frontend Developer
                                            </a>
                                            <a
                                                href="/resume-backend.pdf"
                                                download="MD_Ashraful_Islam_Backend_Resume.pdf"
                                                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-primary"
                                                role="menuitem"
                                            >
                                                Backend Developer
                                            </a>
                                            <a
                                                href="/resume-fullstack.pdf"
                                                download="MD_Ashraful_Islam_Fullstack_Resume.pdf"
                                                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-primary"
                                                role="menuitem"
                                            >
                                                Fullstack Developer
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="relative flex justify-center lg:justify-end">
                    <div
                        ref={circleRightRef}
                        className="absolute -bottom-12 right-0 w-64 h-64 bg-blue-50 dark:bg-gray-800 rounded-full opacity-50 hidden lg:block"
                    ></div>
                    <motion.img
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        whileHover={{ scale: 1.02 }}
                        alt="Portrait of a smiling woman pointing upwards"
                        className="relative z-10 max-w-sm w-full lg:max-w-md rounded-2xl shadow-2xl border-4 border-white dark:border-gray-800 object-cover"
                        src="/profile.jpeg"
                    />
                </div>
            </div>
        </div>
    );
}
