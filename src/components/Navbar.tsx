import { ExternalLink } from "lucide-react";
import Image from "next/image";
import styles from "./Navbar.module.css";

// Server Component - renders static HTML immediately for crawlers
// Navigation links are static, no client-side hydration needed

const navItems = [
    { label: "Projects", href: "#projects", external: false },
    { label: "GitHub", href: "https://github.com/pass-with-high-score", external: true },
    { label: "Contact", href: "mailto:weareateam@pwhs.app", external: true },
];

export default function Navbar() {
    return (
        <nav className={`${styles.navbar} glass-card`}>
            <div className={styles.container}>
                <a href="/" className={styles.logo}>
                    <Image src="/logo.svg" alt="PWHS Logo" width={40} height={40} priority />
                    <span className={styles.logoText}>PWHS</span>
                </a>

                <ul className={styles.navLinks}>
                    {navItems.map((item) => (
                        <li key={item.label}>
                            <a
                                href={item.href}
                                className={styles.navLink}
                                {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                            >
                                {item.label}
                                {item.external && <ExternalLink className={styles.externalIcon} size={12} />}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
