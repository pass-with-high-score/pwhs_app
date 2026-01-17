"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import Image from "next/image";
import styles from "./Team.module.css";

const teamMembers = [
    {
        name: "Nguyễn Quang Minh",
        username: "nqmgaming",
        role: "Founder & Lead Developer",
        avatar: "https://github.com/nqmgaming.png",
        github: "https://github.com/nqmgaming",
        twitter: "https://twitter.com/nqm_gaming",
        bio: "Android & iOS Developer at Newwave Solutions",
    },
    {
        name: "Lotus Reichhart",
        username: "LotusReichhart",
        role: "Developer",
        avatar: "https://github.com/LotusReichhart.png",
        github: "https://github.com/LotusReichhart",
        bio: "Passionate developer & open source contributor",
    },
    {
        name: "VawnDao",
        username: "VawnDao",
        role: "Developer",
        avatar: "https://github.com/VawnDao.png",
        github: "https://github.com/VawnDao",
        linkedin: "https://www.linkedin.com/in/hvdao",
        bio: "Software engineer & tech enthusiast",
    },
];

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

export default function Team() {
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
                    {teamMembers.map((member) => (
                        <motion.div
                            key={member.username}
                            className={`${styles.card} glass-card glow-hover`}
                            variants={itemVariants}
                        >
                            <div className={styles.avatarWrapper}>
                                <Image
                                    src={member.avatar}
                                    alt={member.name}
                                    width={100}
                                    height={100}
                                    className={styles.avatar}
                                />
                            </div>

                            <h3 className={styles.name}>{member.name}</h3>
                            <p className={styles.username}>@{member.username}</p>
                            <p className={styles.role}>{member.role}</p>
                            <p className={styles.bio}>{member.bio}</p>

                            <div className={styles.socials}>
                                <a
                                    href={member.github}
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
