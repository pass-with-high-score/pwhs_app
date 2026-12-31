import Image from "next/image";
import GithubIcon from "./icons/GithubIcon";
import { formatCompactNumber } from "@/lib/github";
import styles from "./Navbar.module.css";

interface NavbarProps {
  githubStars: number;
}

export default function Navbar({ githubStars }: NavbarProps) {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.inner}`} aria-label="Primary">
        <div className={styles.left}>
          <a href="#" className={styles.brand}>
            <Image
              src="/logo.svg"
              alt="PWHS Logo"
              width={26}
              height={26}
              priority
              className={styles.logoImg}
            />
            <span className={styles.brandName}>PWHS</span>
          </a>

          <ul className={styles.navLinks}>
            <li>
              <a href="#products" className={styles.navLink}>
                Products
              </a>
            </li>
            <li>
              <a href="#sponsors" className={styles.navLink}>
                Sponsors
              </a>
            </li>
            <li>
              <a href="#principles" className={styles.navLink}>
                Privacy
              </a>
            </li>
            <li className={styles.sep} aria-hidden="true" />
            <li>
              <a href="#about" className={styles.navLink}>
                About
              </a>
            </li>
            <li>
              <a href="#faq" className={styles.navLink}>
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.right}>
          <a
            href="https://github.com/pass-with-high-score"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.textAction}
          >
            <GithubIcon size={15} />
            <span>GitHub ({formatCompactNumber(githubStars)} ★)</span>
          </a>
          <a href="#products" className={styles.pillCta}>
            Explore Apps
          </a>
        </div>
      </nav>
    </header>
  );
}
