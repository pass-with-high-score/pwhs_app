"use client";

import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import styles from "./Hero.module.css";

const techStack = [
    { name: "Kotlin", color: "#A97BFF" },
    { name: "Swift", color: "#FA7343" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "React", color: "#61DAFB" },
    { name: "Next.js", color: "#FFFFFF" },
];

export default function Hero() {
    return (
        <section className={`${styles.hero} animated-gradient-bg`}>
            <div className={styles.content}>
                <motion.div
                    className={styles.badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className={styles.badgeIcon}>🇻🇳</span>
                    <span>Made in Vietnam</span>
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    We are a <span className="gradient-text">team!</span>
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Building apps & tools for everyone. From mobile applications to developer tools,
                    we create software that makes a difference.
                </motion.p>

                <motion.div
                    className={styles.cta}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <a href="#projects" className="btn-primary">
                        <LayoutGrid size={16} />
                        View Projects
                    </a>
                    <a
                        href="https://github.com/pass-with-high-score"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                    >
                        <GithubIcon size={16} />
                        GitHub
                    </a>
                </motion.div>

                <motion.div
                    className={styles.techStack}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <span className={styles.techLabel}>Our Stack:</span>
                    <div className={styles.techBadges}>
                        {techStack.map((tech, index) => (
                            <motion.span
                                key={tech.name}
                                className="tech-badge"
                                style={{ borderColor: tech.color + "40" }}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                            >
                                <span style={{ color: tech.color }}>●</span>
                                {tech.name}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className={styles.gridOverlay} />
            <div className={styles.glowOrb1} />
            <div className={styles.glowOrb2} />
        </section>
    );
}
