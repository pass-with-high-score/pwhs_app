import Image from "next/image";
import { Star, Tv } from "lucide-react";
import {
  CloudflareIcon,
  FDroidIcon,
  GooglePlayIcon,
  SentryIcon,
} from "./icons/BrandIcons";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { FadeIn } from "./MotionPrimitives";
import type { EcosystemMetrics } from "@/lib/github";
import { formatCompactNumber } from "@/lib/github";
import styles from "./Hero.module.css";

interface HeroProps {
  metrics: EcosystemMetrics;
}

export default function Hero({ metrics }: HeroProps) {
  return (
    <section className={styles.hero}>
      {/* Proton-style asymmetrical soft radial side glows */}
      <div className={styles.glowLeft} aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.center}>
          <FadeIn immediate y={24} delay={0}>
            <h1 className={styles.title}>
              A better Android starts with
              <br />
              privacy and zero ads
            </h1>
          </FadeIn>

          <FadeIn immediate y={18} delay={0.09}>
            <p className={styles.subtitle}>
              Take control of your device with open-source apps built by PWHS —
              fast, ad-free, and trusted worldwide.
            </p>
          </FadeIn>

          <FadeIn immediate y={14} delay={0.17}>
            <div className={styles.ctaRow}>
              <a href="#products" className="btn-pill-primary">
                Explore our apps
              </a>
              <a
                href="https://github.com/pass-with-high-score"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                View on GitHub
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Proton-style Staggered App Icon Tile Grid with Edge Fade */}
        <FadeIn immediate y={22} delay={0.25}>
        <div className={styles.tileStage} aria-label="PWHS App Ecosystem">
          <div className={styles.tileRow}>
            <div className={`${styles.tile} ${styles.tileGhost}`} aria-hidden="true" />
            {["universal-installer", "blockads", "bento-files", "aneko"].map((id) => {
              const app = FLAGSHIP_PRODUCTS.find((p) => p.id === id)!;
              const label =
                id === "universal-installer"
                  ? "Installer"
                  : id === "blockads"
                    ? "BlockAds"
                    : id === "bento-files"
                      ? "Bento Files"
                      : "ANeko";
              return (
                <a key={app.id} href={`#band-${app.id}`} className={styles.tile}>
                  <Image
                    src={app.iconUrl}
                    alt={app.name}
                    width={44}
                    height={44}
                    className={styles.tileImg}
                  />
                  <span className={styles.tileLabel}>{label}</span>
                </a>
              );
            })}
            <div className={`${styles.tile} ${styles.tileGhost}`} aria-hidden="true" />
          </div>

          <div className={`${styles.tileRow} ${styles.tileRowOffset}`}>
            <div className={`${styles.tile} ${styles.tileGhost}`} aria-hidden="true" />
            {(() => {
              const crystal = FLAGSHIP_PRODUCTS.find((p) => p.id === "crystal-scan")!;
              return (
                <a href={`#band-${crystal.id}`} className={styles.tile}>
                  <Image
                    src={crystal.iconUrl}
                    alt={crystal.name}
                    width={44}
                    height={44}
                    className={styles.tileImg}
                  />
                  <span className={styles.tileLabel}>Crystal Scan</span>
                </a>
              );
            })()}
            <a
              href="https://github.com/pass-with-high-score/universal-antisplit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.tile}
            >
              <Image
                src="/images/universal-antisplit/icon.png"
                alt="Universal AntiSplit"
                width={44}
                height={44}
                className={styles.tileImg}
              />
              <span className={styles.tileLabel}>AntiSplit</span>
            </a>
            <a href="#band-universal-installer" className={styles.tile}>
              <Image
                src="/images/appshield/icon.png"
                alt="AppShield"
                width={44}
                height={44}
                className={styles.tileImg}
              />
              <span className={styles.tileLabel}>AppShield</span>
            </a>
            <a href="#band-universal-installer" className={styles.tile}>
              <div className={styles.tileVector}>
                <Tv size={22} />
              </div>
              <span className={styles.tileLabel}>Android TV</span>
            </a>
            <div className={`${styles.tile} ${styles.tileGhost}`} aria-hidden="true" />
          </div>
        </div>
        </FadeIn>

        {/* Proton-style 3-Column Horizontal Trust Strip */}
        <FadeIn y={18} delay={0.1}>
        <div className={styles.trustStrip} id="impact">
          {/* Col 1: Downloads & Users */}
          <div className={styles.trustCol}>
            <div className={styles.statHeadline}>
              {formatCompactNumber(metrics.totalDownloads)}+ downloads
            </div>
            <p className={styles.trustSub}>
              {formatCompactNumber(metrics.monthlyActiveUsers)}+ monthly active
              users &amp; {formatCompactNumber(metrics.githubStars)}+ GitHub ★
            </p>
          </div>

          {/* Col 2: Store Ratings */}
          <div className={styles.trustCol}>
            <div className={styles.storeBadges}>
              <span className={styles.circleBadge} title="Google Play">
                <GooglePlayIcon size={15} />
              </span>
              <span className={styles.circleBadge} title="F-Droid & IzzyOnDroid">
                <FDroidIcon size={15} />
              </span>
              <div className={styles.starsRow} aria-label="4.8 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className={styles.trustSub}>
              <strong>{metrics.avgPlayRating}★ app rating</strong> across{" "}
              {metrics.totalPlayReviews.toLocaleString("en-US")}+ reviews · 99.4%
              crash-free
            </p>
          </div>

          {/* Col 3: Official Sponsors */}
          <div className={styles.trustCol}>
            <div className={styles.sponsorPills}>
              <a href="#sponsors" className={styles.sponsorPill}>
                <SentryIcon size={15} />
                <span>Sentry</span>
              </a>
              <a href="#sponsors" className={styles.sponsorPill}>
                <CloudflareIcon size={18} />
                <span>Cloudflare</span>
              </a>
            </div>
            <p className={styles.trustSub}>
              Sponsored by Sentry Open Source &amp; Cloudflare for Startups
            </p>
          </div>
        </div>
        </FadeIn>
      </div>
    </section>
  );
}
