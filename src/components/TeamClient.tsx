"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import Image from "next/image";
import styles from "./Team.module.css";
import type { GitHubUser } from "@/lib/github";

interface EnrichedMember extends GitHubUser {
    role: string;
    linkedin?: string;
    twitter?: string;
}

interface TeamClientProps {
    members: EnrichedMember[];
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
} as const;

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
} as const;

export default function TeamClient({ members }: TeamClientProps) {
    return (
        <section id="team" className={styles.team}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className={styles.title}>
                        Meet the <span className="gradient-text">Team</span>
                    </h2>
                    <p className={styles.subtitle}>
                        The people behind PWHS
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {members.map((member) => (
                        <motion.div
                            key={member.login}
                            className={`${styles.card} glass-card glow-hover`}
                            variants={itemVariants}
                        >
                            <div className={styles.avatarWrapper}>
                                <Image
                                    src={member.avatar_url}
                                    alt={member.name || member.login}
                                    width={100}
                                    height={100}
                                    className={styles.avatar}
                                />
                            </div>

                            <h3 className={styles.name}>{member.name || member.login}</h3>
                            <p className={styles.username}>@{member.login}</p>
                            <p className={styles.role}>{member.role}</p>
                            <p className={styles.bio}>
                                {member.bio || member.company || "Open source contributor"}
                            </p>

                            <div className={styles.socials}>
                                <a
                                    href={member.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.socialLink}
                                    aria-label="GitHub"
                                >
                                    <GithubIcon size={18} />
                                </a>
                                {member.linkedin && (
                                    <a
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.socialLink}
                                        aria-label="LinkedIn"
                                    >
                                        <LinkedinIcon size={18} />
                                    </a>
                                )}
                                {member.twitter && (
                                    <a
                                        href={member.twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.socialLink}
                                        aria-label="Twitter"
                                    >
                                        <Globe size={18} />
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
