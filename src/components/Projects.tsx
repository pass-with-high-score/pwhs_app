"use client";

import { motion } from "framer-motion";
import { Folder, Star, GitFork } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import styles from "./Projects.module.css";

const projects = [
    {
        name: "ANeko",
        description: "A cute cat animation that follows your finger on Android. Modern reborn of the classic ANeko app.",
        stars: 420,
        forks: 45,
        tech: "Kotlin",
        techColor: "#A97BFF",
        url: "https://github.com/pass-with-high-score/ANeko",
        featured: true,
    },
    {
        name: "Aneko-skin",
        description: "Collection of skins for ANeko app. Customize your virtual pet with various themes.",
        stars: 231,
        forks: 4,
        tech: "Assets",
        techColor: "#00FF88",
        url: "https://github.com/pass-with-high-score/Aneko-skin",
        featured: false,
    },
    {
        name: "QuickMem",
        description: "Android flashcard app for efficient learning, similar to Quizlet. Built with Jetpack Compose.",
        stars: 8,
        forks: 3,
        tech: "Kotlin",
        techColor: "#A97BFF",
        url: "https://github.com/pass-with-high-score/quickmem-app",
        featured: false,
    },
    {
        name: "QuickMem iOS",
        description: "iOS version of QuickMem. Native Swift implementation for Apple devices.",
        stars: 2,
        forks: 0,
        tech: "Swift",
        techColor: "#FA7343",
        url: "https://github.com/pass-with-high-score/quickmem-app-ios",
        featured: false,
    },
    {
        name: "DevTools",
        description: "Free online developer tools. 100% client-side processing, no signup required.",
        stars: 4,
        forks: 1,
        tech: "TypeScript",
        techColor: "#3178C6",
        url: "https://github.com/pass-with-high-score/check-subdomain",
        featured: false,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
} as const;

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className={styles.title}>
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Open source projects we&apos;re proud of
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {projects.map((project) => (
                        <motion.a
                            key={project.name}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.card} ${project.featured ? styles.featured : ""} glass-card glow-hover`}
                            variants={itemVariants}
                        >
                            <div className={styles.cardHeader}>
                                <div className={styles.projectIcon}>
                                    <Folder size={20} />
                                </div>
                                <span className="tech-badge" style={{ borderColor: project.techColor + "40" }}>
                                    <span style={{ color: project.techColor }}>●</span>
                                    {project.tech}
                                </span>
                            </div>

                            <h3 className={styles.projectName}>{project.name}</h3>
                            <p className={styles.projectDesc}>{project.description}</p>

                            <div className={styles.cardFooter}>
                                <div className={styles.stats}>
                                    <span className={styles.stat}>
                                        <Star size={14} />
                                        {project.stars}
                                    </span>
                                    {project.forks > 0 && (
                                        <span className={styles.stat}>
                                            <GitFork size={14} />
                                            {project.forks}
                                        </span>
                                    )}
                                </div>
                                <span className={styles.arrow}>→</span>
                            </div>
                        </motion.a>
                    ))}

                    {/* View More Card */}
                    <motion.a
                        href="https://github.com/orgs/pass-with-high-score/repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.card} ${styles.viewMore} glass-card glow-hover`}
                        variants={itemVariants}
                    >
                        <div className={styles.viewMoreContent}>
                            <GithubIcon size={32} />
                            <span>View all 43 repos</span>
                            <span className={styles.arrow}>→</span>
                        </div>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
