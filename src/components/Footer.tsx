"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className={styles.brand}>
                        <span className={styles.logo}>
                            <Image src="/logo.svg" alt="PWHS Logo" width={32} height={32} />
                            PWHS
                        </span>
                        <p className={styles.tagline}>We are a team!</p>
                    </div>

                    <div className={styles.links}>
                        <a
                            href="https://github.com/pass-with-high-score"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            <GithubIcon size={20} />
                            GitHub
                        </a>
                        <a
                            href="mailto:weareateam@pwhs.app"
                            className={styles.link}
                        >
                            <Mail size={20} />
                            Email
                        </a>
                    </div>
                </motion.div>

                <div className={styles.divider} />

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} PWHS. All rights reserved.
                    </p>
                    <p className={styles.location}>
                        Made with 💚 in Vietnam 🇻🇳
                    </p>
                </div>
            </div>
        </footer>
    );
}
