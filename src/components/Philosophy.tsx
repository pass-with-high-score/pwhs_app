import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import type { EcosystemMetrics } from "@/lib/github";
import { formatCompactNumber } from "@/lib/github";
import styles from "./Philosophy.module.css";

interface PhilosophyProps {
  metrics: EcosystemMetrics;
}

const pillars = [
  {
    title: "100% ad-free, forever",
    description:
      "None of our apps include ad SDKs, intrusive banners, or popups. Every interface is designed around speed, clarity, and battery life.",
    linkLabel: "Browse our apps",
    href: "#products",
  },
  {
    title: "On-device privacy",
    description:
      "DNS filtering, APK manifest analysis, and barcode decoding run locally on your Android device — your personal data stays with you.",
    linkLabel: "Explore BlockAds",
    href: "https://blockads.pwhs.app",
    external: true,
  },
  {
    title: "Open source & auditable",
    description:
      "Our flagship source code is public on GitHub and independently packaged on IzzyOnDroid and F-Droid so anyone can verify every release.",
    linkLabel: "Inspect on GitHub",
    href: "https://github.com/pass-with-high-score",
    external: true,
  },
  {
    title: "Built for every screen",
    description:
      "Native Material 3 experiences engineered for Android phones, tablets, Android TV D-pad navigation, and Wear OS smartwatches.",
    linkLabel: "Explore Universal Installer",
    href: "https://universal-installer.pwhs.app",
    external: true,
  },
  {
    title: "99.4% crash-free stability",
    description:
      "Production releases are continuously monitored with Sentry Open Source so issues are caught and fixed rapidly across Android versions.",
    linkLabel: "See our sponsors",
    href: "#sponsors",
  },
  {
    title: "Community driven",
    description:
      "Shaped by thousands of GitHub stargazers, issue reporters, and translators across the globe — never by ad-tech investors.",
    linkLabel: "Join the community",
    href: "https://github.com/pass-with-high-score",
    external: true,
  },
];

export default function Philosophy({ metrics }: PhilosophyProps) {
  return (
    <section id="principles" className={styles.section}>
      <div className="container">
        {/* Proton-style Full-Width Rounded Milestone Card */}
        <FadeIn y={24}>
        <div className={styles.milestoneCard}>
          <Image
            src="/logo.svg"
            alt="PWHS"
            width={48}
            height={48}
            className={styles.milestoneLogo}
          />
          <h2 className={styles.milestoneTitle}>
            Over {formatCompactNumber(metrics.totalDownloads)} downloads and{" "}
            {formatCompactNumber(metrics.githubStars)}+ GitHub stars worldwide
          </h2>
          <p className={styles.milestoneSub}>
            {formatCompactNumber(metrics.monthlyActiveUsers)}+ monthly active
            users · {metrics.avgPlayRating}★ Google Play rating ·{" "}
            {metrics.crashFreeRate} crash-free
          </p>
          <div className={styles.milestoneCtas}>
            <a
              href="https://github.com/pass-with-high-score"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-primary"
            >
              Explore on GitHub
            </a>
            <a
              href="https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline"
            >
              Google Play Store
            </a>
          </div>
        </div>
        </FadeIn>

        {/* Proton-style Clean 3x2 Borderless Pillar Grid */}
        <StaggerGrid className={styles.pillarGrid}>
          {pillars.map((item) => (
            <StaggerItem key={item.title} className={styles.pillar}>
              <h3 className={styles.pillarTitle}>{item.title}</h3>
              <p className={styles.pillarDesc}>{item.description}</p>
              <a
                href={item.href}
                {...(item.external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="link-explore"
              >
                {item.linkLabel}
                <ChevronRight size={15} />
              </a>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
