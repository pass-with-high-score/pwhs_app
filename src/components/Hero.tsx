import { LayoutGrid } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import styles from "./Hero.module.css";
import { AnimatedDiv, AnimatedH1, AnimatedP, AnimatedSpan } from "./AnimatedWrappers";

// Hero Component - Server Component wrapper with Client animations
// Static content renders immediately for SEO, animations hydrate progressively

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
                {/* Badge with animation wrapper */}
                <AnimatedDiv
                    className={styles.badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className={styles.badgeIcon}>🇻🇳</span>
                    <span>Made in Vietnam</span>
                </AnimatedDiv>

                {/* H1 - Critical for SEO, includes primary keywords */}
                <AnimatedH1
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    Open Source <span className="gradient-text">Apps</span> from Vietnam
                </AnimatedH1>

                {/* Subtitle - Secondary keywords and value proposition */}
                <AnimatedP
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    PWHS builds free, open source mobile apps and developer tools.
                    Android and iOS applications crafted with Kotlin, Swift, and TypeScript.
                </AnimatedP>

                {/* CTA Buttons */}
                <AnimatedDiv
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
                </AnimatedDiv>

                {/* Tech Stack */}
                <AnimatedDiv
                    className={styles.techStack}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <span className={styles.techLabel}>Our Stack:</span>
                    <div className={styles.techBadges}>
                        {techStack.map((tech, index) => (
                            <AnimatedSpan
                                key={tech.name}
                                className="tech-badge"
                                style={{ borderColor: tech.color + "40" }}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                            >
                                <span style={{ color: tech.color }}>●</span>
                                {tech.name}
                            </AnimatedSpan>
                        ))}
                    </div>
                </AnimatedDiv>
            </div>

            {/* Decorative Elements - CSS only, no JS needed */}
            <div className={styles.gridOverlay} />
            <div className={styles.glowOrb1} />
            <div className={styles.glowOrb2} />
        </section>
    );
}
