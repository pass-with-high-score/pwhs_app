"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Download,
  Star,
  Users,
  ShieldCheck,
  Award,
  GitBranch,
} from "lucide-react";
import type { EcosystemMetrics } from "@/lib/github";
import { formatCompactNumber } from "@/lib/github";
import styles from "./Stats.module.css";

interface StatsClientProps {
  metrics: EcosystemMetrics;
}

function AnimatedCounter({
  target,
  format = "compact",
  suffix = "",
}: {
  target: number;
  format?: "compact" | "plain";
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const steps = 40;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      const progress = 1 - Math.pow(1 - step / steps, 3);
      const val = Math.round(target * progress);
      if (step >= steps) {
        setDisplay(target);
        clearInterval(timer);
      } else {
        setDisplay(val);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  const formatted =
    format === "compact"
      ? formatCompactNumber(display)
      : display.toLocaleString("en-US");

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsClient({ metrics }: StatsClientProps) {
  return (
    <section id="impact" className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">Verified Impact</span>
          <h2 className={styles.title}>
            Trusted at <span className="gradient-text">Global Scale</span>
          </h2>
          <p className={styles.subtitle}>
            Real adoption across Google Play, GitHub Releases, IzzyOnDroid, and
            F-Droid — synced automatically from public telemetry.
          </p>
        </motion.div>

        <div className={styles.bento}>
          {/* Hero Stat Card: Total Downloads */}
          <motion.div
            className={`${styles.card} ${styles.cardFeatured} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.cardTop}>
              <div className={`${styles.iconBox} ${styles.iconOrange}`}>
                <Download size={22} />
              </div>
              <span className={styles.liveChip}>Live + Verified</span>
            </div>

            <div className={styles.bigValue}>
              <AnimatedCounter target={metrics.totalDownloads} suffix="+" />
            </div>
            <div className={styles.label}>Total Ecosystem Downloads</div>
            <p className={styles.detail}>
              Over {formatCompactNumber(metrics.appDownloads)}+ direct app
              installs plus 304K+ open-source ANeko skin packs — excluding
              additional F-Droid Main mirrors.
            </p>

            <div className={styles.breakdown}>
              <div className={styles.breakdownItem}>
                <span className={styles.breakdownSource}>GitHub Releases</span>
                <span className={styles.breakdownVal}>
                  {formatCompactNumber(metrics.githubDownloads)}+
                </span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.breakdownSource}>IzzyOnDroid (12m)</span>
                <span className={styles.breakdownVal}>
                  {formatCompactNumber(metrics.izzyDownloads)}+
                </span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.breakdownSource}>Google Play</span>
                <span className={styles.breakdownVal}>
                  {formatCompactNumber(metrics.playStoreInstalls)}+
                </span>
              </div>
            </div>
          </motion.div>

          {/* GitHub Stars */}
          <motion.div
            className={`${styles.card} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <div className={`${styles.iconBox} ${styles.iconAmber}`}>
              <Star size={20} />
            </div>
            <div className={styles.value}>
              <AnimatedCounter
                target={metrics.githubStars}
                format="plain"
                suffix="+"
              />
            </div>
            <div className={styles.label}>GitHub Stars</div>
            <p className={styles.detail}>
              Across {metrics.publicRepos}+ public repositories and{" "}
              {metrics.githubForks}+ community forks.
            </p>
          </motion.div>

          {/* Active Users */}
          <motion.div
            className={`${styles.card} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <div className={`${styles.iconBox} ${styles.iconEmerald}`}>
              <Users size={20} />
            </div>
            <div className={styles.value}>
              <AnimatedCounter target={metrics.monthlyActiveUsers} suffix="+" />
            </div>
            <div className={styles.label}>Monthly Active Users</div>
            <p className={styles.detail}>
              45K+ bi-weekly active users on Universal Installer alone, plus
              privacy-first offline users.
            </p>
          </motion.div>

          {/* Play Store Rating */}
          <motion.div
            className={`${styles.card} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
          >
            <div className={`${styles.iconBox} ${styles.iconAmber}`}>
              <Award size={20} />
            </div>
            <div className={styles.value}>{metrics.avgPlayRating}★</div>
            <div className={styles.label}>Google Play Rating</div>
            <p className={styles.detail}>
              {metrics.totalPlayReviews.toLocaleString("en-US")}+ verified user
              reviews across 100% ad-free apps.
            </p>
          </motion.div>

          {/* Crash-Free Rate */}
          <motion.div
            className={`${styles.card} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <div className={`${styles.iconBox} ${styles.iconEmerald}`}>
              <ShieldCheck size={20} />
            </div>
            <div className={styles.value}>{metrics.crashFreeRate}</div>
            <div className={styles.label}>Crash-Free Users</div>
            <p className={styles.detail}>
              Continuously monitored in production with Sentry error &amp;
              performance tracking.
            </p>
          </motion.div>

          {/* Open-Source Velocity */}
          <motion.div
            className={`${styles.card} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.24 }}
          >
            <div className={`${styles.iconBox} ${styles.iconOrange}`}>
              <GitBranch size={20} />
            </div>
            <div className={styles.value}>175+</div>
            <div className={styles.label}>Public Releases Shipped</div>
            <p className={styles.detail}>
              Frequent, transparent updates across Android, Android TV, Wear OS,
              and developer tooling.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
