"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import styles from "./Navbar.module.css";

const navItems = [
    { label: "Projects", href: "#projects" },
    { label: "GitHub", href: "https://github.com/pass-with-high-score", external: true },
    { label: "Contact", href: "mailto:weareateam@pwhs.app", external: true },
];

export default function Navbar() {
    return (
        <motion.nav
            className={`${styles.navbar} glass-card`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className={styles.container}>
                <a href="/" className={styles.logo}>
                    <Image src="/logo.svg" alt="PWHS Logo" width={40} height={40} />
                    <span className={styles.logoText}>PWHS</span>
                </a>

                <ul className={styles.navLinks}>
                    {navItems.map((item, index) => (
                        <motion.li
                            key={item.label}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * (index + 1), duration: 0.3 }}
                        >
                            <a
                                href={item.href}
                                className={styles.navLink}
                                {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                            >
                                {item.label}
                                {item.external && <ExternalLink className={styles.externalIcon} size={12} />}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </motion.nav>
    );
}
