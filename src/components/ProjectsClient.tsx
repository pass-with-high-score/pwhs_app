"use client";

import { motion } from "framer-motion";
import { Folder, Star, GitFork } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import styles from "./Projects.module.css";
import type { GitHubRepo } from "@/lib/github";
import { getLanguageColor } from "@/lib/github";

interface ProjectsClientProps {
    repos: GitHubRepo[];
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
} as const;

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
} as const;

export default function ProjectsClient({ repos }: ProjectsClientProps) {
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
                    {repos.map((repo, index) => (
                        <motion.a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.card} ${index === 0 ? styles.featured : ""} glass-card glow-hover`}
                            variants={itemVariants}
                        >
                            <div className={styles.cardHeader}>
                                <div className={styles.projectIcon}>
                                    <Folder size={20} />
                                </div>
                                {repo.language && (
                                    <span
                                        className="tech-badge"
                                        style={{ borderColor: getLanguageColor(repo.language) + "40" }}
                                    >
                                        <span style={{ color: getLanguageColor(repo.language) }}>●</span>
                                        {repo.language}
                                    </span>
                                )}
                            </div>

                            <h3 className={styles.projectName}>{repo.name}</h3>
                            <p className={styles.projectDesc}>
                                {repo.description || "No description available"}
                            </p>

                            <div className={styles.cardFooter}>
                                <div className={styles.stats}>
                                    <span className={styles.stat}>
                                        <Star size={14} />
                                        {repo.stargazers_count}
                                    </span>
                                    {repo.forks_count > 0 && (
                                        <span className={styles.stat}>
                                            <GitFork size={14} />
                                            {repo.forks_count}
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
                            <span>View all repos</span>
                            <span className={styles.arrow}>→</span>
                        </div>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
