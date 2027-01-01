import { Plus } from "lucide-react";
import styles from "./FAQ.module.css";

const faqData = [
  {
    question: "What is PWHS (Pass With High Score)?",
    answer:
      "PWHS (also published as NQM Innovation Lab on Google Play) is an independent open-source software studio from Vietnam. We build 100% ad-free, privacy-first Android apps and developer tools with over 1.2M+ downloads worldwide.",
  },
  {
    question: "Where can I download PWHS apps?",
    answer:
      "Our flagship apps — Universal Installer, BlockAds / ZephyrNG, Bento Files, ANeko Reborn, and Crystal Scan — are distributed on Google Play, GitHub Releases, IzzyOnDroid, and F-Droid.",
  },
  {
    question: "Are PWHS apps really ad-free and privacy-first?",
    answer:
      "Yes. None of our apps include ad SDKs, banner ads, or fullscreen popups. Core functionality like DNS filtering, APK inspection, and barcode scanning runs locally on your device.",
  },
  {
    question: "Who sponsors PWHS?",
    answer:
      "PWHS is sponsored by Sentry through the Sentry Open Source Program (powering crash and performance monitoring) and by Cloudflare through Cloudflare for Startups (powering edge APIs, R2 storage, and global CDN).",
  },
  {
    question: "How can I contribute or report an issue?",
    answer:
      "You can open issues, submit pull requests, or contribute translations directly on github.com/pass-with-high-score, or contact us at weareateam@pwhs.app.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <header className={styles.header}>
            <span className="section-eyebrow">FAQ</span>
            <h2 className={styles.title}>Common questions</h2>
            <p className={styles.subtitle}>
              Quick answers about our apps, distribution channels, and
              sponsorships.
            </p>
          </header>

          <div className={styles.list}>
            {faqData.map((item, idx) => (
              <details
                key={item.question}
                className={styles.item}
                open={idx === 0}
              >
                <summary className={styles.summary}>
                  <span>{item.question}</span>
                  <Plus size={16} className={styles.plusIcon} />
                </summary>
                <p className={styles.answer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
