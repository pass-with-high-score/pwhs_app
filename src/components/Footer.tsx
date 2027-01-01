import Image from "next/image";
import { Mail } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import { FDroidIcon, GooglePlayIcon } from "./icons/BrandIcons";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Proton-style Clean Final CTA on White */}
      <div className={styles.finalCta}>
        <div className="container">
          <div className={styles.appStrip}>
            {FLAGSHIP_PRODUCTS.map((app) => (
              <a key={app.id} href={`#band-${app.id}`} className={styles.miniTile}>
                <Image
                  src={app.iconUrl}
                  alt={app.name}
                  width={36}
                  height={36}
                  className={styles.miniImg}
                />
                <span>
                  {app.id === "universal-installer"
                    ? "Installer"
                    : app.id === "blockads"
                      ? "BlockAds"
                      : app.id === "bento-files"
                        ? "Bento Files"
                        : app.id === "aneko"
                          ? "ANeko"
                          : "Crystal"}
                </span>
              </a>
            ))}
          </div>

          <h2 className={styles.ctaTitle}>
            Choose Android apps where your privacy comes first
          </h2>
          <p className={styles.ctaSub}>
            100% ad-free, open-source software — available on Google Play,
            GitHub, IzzyOnDroid, and F-Droid.
          </p>
          <a
            href="https://github.com/pass-with-high-score"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-primary"
          >
            Explore PWHS on GitHub
          </a>
        </div>
      </div>

      {/* Proton-style Clean White Multi-Column Footer */}
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <a href="#" className={styles.logo}>
              <Image
                src="/logo.svg"
                alt="PWHS Logo"
                width={26}
                height={26}
                className={styles.logoImg}
              />
              <span>PWHS</span>
            </a>
            <p className={styles.brandTag}>Privacy by default</p>

            <div className={styles.socialRow}>
              <a
                href="https://github.com/pass-with-high-score"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBox}
                aria-label="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBox}
                aria-label="Google Play"
              >
                <GooglePlayIcon size={15} />
              </a>
              <a
                href="https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.universalinstaller"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBox}
                aria-label="IzzyOnDroid / F-Droid"
              >
                <FDroidIcon size={15} />
              </a>
              <a
                href="mailto:weareateam@pwhs.app"
                className={styles.socialBox}
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>

            <p className={styles.address}>
              PWHS (Pass With High Score)
              <br />
              NQM Innovation Lab · Vietnam
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Products</h4>
            <ul className={styles.colList}>
              <li>
                <a
                  href="https://universal-installer.pwhs.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Universal Installer
                </a>
              </li>
              <li>
                <a
                  href="https://blockads.pwhs.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BlockAds / ZephyrNG
                </a>
              </li>
              <li>
                <a
                  href="https://bentofiles.pwhs.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bento Files
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/pass-with-high-score/ANeko"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ANeko Reborn
                </a>
              </li>
              <li>
                <a
                  href="https://crystalscan.pwhs.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Crystal Scan
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/pass-with-high-score/universal-antisplit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Universal AntiSplit
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Open Source</h4>
            <ul className={styles.colList}>
              <li>
                <a
                  href="https://github.com/pass-with-high-score"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Organization
                </a>
              </li>
              <li>
                <a
                  href="https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.universalinstaller"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  IzzyOnDroid Repository
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Play Store
                </a>
              </li>
              <li>
                <a href="#principles">Privacy Principles</a>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Organization</h4>
            <ul className={styles.colList}>
              <li>
                <a href="#sponsors">Sponsors (Sentry &amp; Cloudflare)</a>
              </li>
              <li>
                <a href="#about">About PWHS</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="mailto:weareateam@pwhs.app">Contact</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {currentYear} PWHS (Pass With High Score). All rights reserved.
          </p>
          <p className={styles.copy}>
            Made in Vietnam · Sponsored by Sentry &amp; Cloudflare
          </p>
        </div>
      </div>
    </footer>
  );
}
