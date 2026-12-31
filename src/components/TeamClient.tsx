"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Minus, Plus } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import { GooglePlayIcon, XIcon } from "./icons/BrandIcons";
import type { GitHubUser } from "@/lib/github";
import styles from "./Team.module.css";

interface EnrichedMember extends GitHubUser {
  role: string;
  twitter?: string;
  playStore?: string;
}

interface TeamClientProps {
  members: EnrichedMember[];
}

const storyItems = [
  {
    title: "Our story begins in Vietnam, building tools we needed ourselves",
    body: "PWHS (Pass With High Score / NQM Innovation Lab) started with a simple conviction: essential Android utilities like APK installers, DNS firewalls, and QR scanners should be fast, transparent, and completely free of ad-tech bloat.",
  },
  {
    title: "Built with the open-source community, for everyone",
    body: "Every flagship app evolves alongside thousands of GitHub stargazers, IzzyOnDroid & F-Droid maintainers, translators, and users who submit bug reports and pull requests from around the world.",
  },
];

const stack = [
  "Kotlin & Compose",
  "Rust",
  "Go",
  "TypeScript & Next.js",
  "Cloudflare Workers",
];

export default function TeamClient({ members }: TeamClientProps) {
  const [openIdx, setOpenIdx] = useState(0);
  const founder = members[0];

  return (
    <section id="about" className={styles.section}>
      <div className="container">
        {/* Proton-style 50/50 Rounded Split Story Card */}
        <motion.div
          className={styles.splitCard}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.leftPane}>
            <span className={styles.eyebrow}>Our Mission</span>

            <div className={styles.accordion}>
              {storyItems.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.title} className={styles.accItem}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(idx)}
                      aria-expanded={isOpen}
                      className={styles.accTrigger}
                    >
                      <span>{item.title}</span>
                      <span className={styles.circleBtn}>
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          className={styles.accBody}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          {item.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className={styles.stackRow}>
              {stack.map((tech) => (
                <span key={tech} className={styles.stackPill}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {founder && (
            <div className={styles.rightPane}>
              <div className={styles.founderCard}>
                <div className={styles.founderTop}>
                  <Image
                    src={founder.avatar_url}
                    alt={founder.name || founder.login}
                    width={72}
                    height={72}
                    className={styles.avatar}
                  />
                  <div>
                    <h3 className={styles.name}>
                      {founder.name || founder.login}
                    </h3>
                    <p className={styles.role}>{founder.role}</p>
                    <p className={styles.loc}>
                      <MapPin size={12} />
                      {founder.location || "Vietnam"}
                    </p>
                  </div>
                </div>

                <p className={styles.bio}>
                  {founder.bio ||
                    "Building privacy-first Android apps & open-source developer tools at PWHS."}
                </p>

                <div className={styles.socials}>
                  <a
                    href={founder.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                  >
                    <GithubIcon size={14} />
                    GitHub
                  </a>
                  {founder.playStore && (
                    <a
                      href={founder.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialPill}
                    >
                      <GooglePlayIcon size={13} />
                      Google Play
                    </a>
                  )}
                  {founder.twitter && (
                    <a
                      href={founder.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialPill}
                    >
                      <XIcon size={13} />
                      X
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
