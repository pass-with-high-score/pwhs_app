import { ChevronRight } from "lucide-react";
import { CloudflareIcon, SentryIcon } from "./icons/BrandIcons";
import { FadeIn, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import styles from "./Sponsors.module.css";

const sponsors = [
  {
    name: "Sentry",
    program: "Open Source Sponsor",
    href: "https://sentry.io/for/open-source/",
    description:
      "Real-time crash reporting, release health, and performance monitoring across our Android ecosystem — helping us maintain a 99.4% crash-free experience.",
    tags: ["Error Monitoring", "Release Health", "Performance"],
    logo: "sentry" as const,
  },
  {
    name: "Cloudflare",
    program: "Cloudflare for Startups",
    href: "https://www.cloudflare.com/forstartups/",
    description:
      "Global edge network, Workers, R2 object storage, and CDN powering fast APIs, filter updates, and reliable distribution across all pwhs.app services.",
    tags: ["Workers", "R2 Storage", "Global Edge CDN"],
    logo: "cloudflare" as const,
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className={styles.section}>
      <div className="container">
        <FadeIn y={20}>
          <div className={styles.header}>
            <h2 className={styles.title}>
              Sponsored and powered by industry leaders
            </h2>
            <p className={styles.subtitle}>
              Our open-source work stays free and sustainable thanks to official
              sponsorships from Sentry and Cloudflare.
            </p>
          </div>
        </FadeIn>

        <StaggerGrid className={styles.grid}>
          {sponsors.map((sponsor) => (
            <StaggerItem key={sponsor.name}>
              <a
                href={sponsor.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <div className={styles.brandRow}>
                  <div className={styles.logoBox}>
                    {sponsor.logo === "sentry" ? (
                      <SentryIcon size={26} />
                    ) : (
                      <CloudflareIcon size={30} />
                    )}
                  </div>
                  <div>
                    <h3 className={styles.name}>{sponsor.name}</h3>
                    <span className={styles.program}>{sponsor.program}</span>
                  </div>
                </div>

                <p className={styles.desc}>{sponsor.description}</p>

                <div className={styles.footer}>
                  <div className={styles.tags}>
                    {sponsor.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="link-explore">
                    Learn more
                    <ChevronRight size={15} />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
