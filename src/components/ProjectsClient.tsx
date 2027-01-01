"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";
import { FDroidIcon, GooglePlayIcon } from "./icons/BrandIcons";
import type { EcosystemTool, FlagshipProduct } from "@/data/products";
import { formatCompactNumber } from "@/lib/github";
import styles from "./Projects.module.css";

interface EnrichedFlagship extends FlagshipProduct {
  displayStars?: number;
}

interface EnrichedTool extends EcosystemTool {
  stars: number;
}

interface ProjectsClientProps {
  flagship: EnrichedFlagship[];
  tools: EnrichedTool[];
  totalRepos: number;
}

function ScreenshotCarousel({
  product,
  tintClass,
}: {
  product: EnrichedFlagship;
  tintClass: string;
}) {
  const [index, setIndex] = useState(0);
  const slides = product.screenshots;
  const current = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <motion.div
      className={styles.stageWrap}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`${styles.stage} ${tintClass}`}>
        <div className={styles.stageCaptionWrap}>
          <span className={styles.stageEyebrow}>{product.name}</span>
          <AnimatePresence mode="wait">
            <motion.h4
              key={current.caption}
              className={styles.stageCaption}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {current.caption}
            </motion.h4>
          </AnimatePresence>
        </div>

        <div className={styles.phoneBezel}>
          <div className={styles.phoneViewport}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.url}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: "100%", height: "100%", display: "flex" }}
              >
                <Image
                  src={current.url}
                  alt={`${product.name} — ${current.caption}`}
                  width={250}
                  height={500}
                  className={styles.phoneImg}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <div className={styles.carouselControls}>
          <button
            type="button"
            onClick={prev}
            className={styles.circleCtrl}
            aria-label={`Previous ${product.name} screenshot`}
          >
            <ChevronLeft size={16} />
          </button>

          <div className={styles.dotPill}>
            {slides.map((s, i) => (
              <button
                key={s.url}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className={styles.circleCtrl}
            aria-label={`Next ${product.name} screenshot`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </motion.div>
  );
}

function ProductBlock({ product }: { product: EnrichedFlagship }) {
  return (
    <div id={`band-${product.id}`} className={styles.productBlock}>
      <div className={styles.productHead}>
        <Image
          src={product.iconUrl}
          alt={`${product.name} icon`}
          width={40}
          height={40}
          className={styles.productIcon}
        />
        <div>
          <h3 className={styles.productTitle}>{product.name}</h3>
          <p className={styles.productMetrics}>
            {product.metrics.downloadsLabel}
            {product.displayStars !== undefined &&
              ` · ${formatCompactNumber(product.displayStars)} GitHub ★`}
            {product.metrics.playRating &&
              ` · ${product.metrics.playRating}★ Play`}
          </p>
        </div>
      </div>

      <p className={styles.productDesc}>{product.description}</p>

      <div className={styles.productActions}>
        {product.links.playStore && (
          <a
            href={product.links.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-sm"
          >
            <GooglePlayIcon size={13} />
            Get it for free
          </a>
        )}
        {product.links.website && (
          <a
            href={product.links.website}
            target="_blank"
            rel="noopener noreferrer"
            className="link-explore"
          >
            Explore {product.name.split(" ")[0]}
            <ChevronRight size={15} />
          </a>
        )}
        {product.links.github && (
          <a
            href={product.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.subLink}
          >
            <GithubIcon size={14} />
            GitHub
          </a>
        )}
        {product.links.izzyOnDroid && (
          <a
            href={product.links.izzyOnDroid}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.subLink}
          >
            <FDroidIcon size={14} />
            IzzyOnDroid
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsClient({
  flagship,
  tools,
  totalRepos,
}: ProjectsClientProps) {
  const installer = flagship.find((p) => p.id === "universal-installer")!;
  const blockads = flagship.find((p) => p.id === "blockads")!;
  const bento = flagship.find((p) => p.id === "bento-files")!;
  const aneko = flagship.find((p) => p.id === "aneko")!;
  const crystal = flagship.find((p) => p.id === "crystal-scan")!;
  const antisplit = tools.find((t) => t.repoName === "universal-antisplit");

  return (
    <div id="products" className={styles.wrapper}>
      {/* Band 1: Text Left / Visual Right (Proton pattern) */}
      <section className={styles.band}>
        <div className={`container ${styles.bandGrid}`}>
          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.bandHeading}>
              Install, inspect, and control.{" "}
              <span className={styles.bandAccent}>Without ads.</span>
            </h2>

            <ProductBlock product={installer} />

            {antisplit && (
              <div className={styles.secondaryBlock}>
                <div className={styles.productHead}>
                  <Image
                    src="/images/universal-antisplit/icon.png"
                    alt={`${antisplit.name} icon`}
                    width={40}
                    height={40}
                    className={styles.productIcon}
                  />
                  <div>
                    <h3 className={styles.productTitle}>{antisplit.name}</h3>
                    <p className={styles.productMetrics}>
                      Open Source · {antisplit.stars} GitHub ★
                    </p>
                  </div>
                </div>
                <p className={styles.productDesc}>{antisplit.description}</p>
                <a
                  href={antisplit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-explore"
                >
                  Explore on GitHub
                  <ChevronRight size={15} />
                </a>
              </div>
            )}
          </motion.div>

          <ScreenshotCarousel
            product={installer}
            tintClass={styles.tintWarm}
          />
        </div>
      </section>

      {/* Band 2: Visual Left / Text Right (Proton alternating pattern) */}
      <section className={styles.band}>
        <div className={`container ${styles.bandGrid} ${styles.bandReversed}`}>
          <ScreenshotCarousel
            product={blockads}
            tintClass={styles.tintSage}
          />

          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.bandHeading}>
              Browse and scan.{" "}
              <span className={styles.bandAccent}>Privately.</span>
            </h2>

            <ProductBlock product={blockads} />

            <div className={styles.secondaryBlock}>
              <ProductBlock product={crystal} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Band 3: Text Left / Visual Right — Bento Files */}
      <section className={styles.band}>
        <div className={`container ${styles.bandGrid}`}>
          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.bandHeading}>
              Unpack huge archives.{" "}
              <span className={styles.bandAccent}>Powered by Rust.</span>
            </h2>

            <ProductBlock product={bento} />
          </motion.div>

          <ScreenshotCarousel
            product={bento}
            tintClass={styles.tintWarm}
          />
        </div>
      </section>

      {/* Band 4: Visual Left / Text Right — ANeko Reborn */}
      <section className={styles.band}>
        <div className={`container ${styles.bandGrid} ${styles.bandReversed}`}>
          <ScreenshotCarousel
            product={aneko}
            tintClass={styles.tintAmber}
          />

          <motion.div
            className={styles.textCol}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.bandHeading}>
              Delightful companions.{" "}
              <span className={styles.bandAccent}>Zero clutter.</span>
            </h2>

            <ProductBlock product={aneko} />

            <div className={styles.moreRepos}>
              <p className={styles.moreReposText}>
                Plus <strong>{totalRepos}+ public repositories</strong> covering
                on-device ML classifiers, IDE plugins, and open-source Android
                libraries.
              </p>
              <a
                href="https://github.com/orgs/pass-with-high-score/repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="link-explore"
              >
                Explore all {totalRepos}+ repositories on GitHub
                <ChevronRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
