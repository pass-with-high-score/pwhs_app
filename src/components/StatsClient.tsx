"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FolderGit2, Star, Users } from "lucide-react";
import styles from "./Stats.module.css";
import type { OrgStats } from "@/lib/github";

interface StatItemProps {
    value: number;
    suffix?: string;
    label: string;
    icon: React.ReactNode;
}

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            const duration = 2000;
            const steps = 60;
            const increment = value / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return <span ref={ref}>{count}{suffix}</span>;
}

function StatItem({ value, suffix, label, icon }: StatItemProps) {
    return (
        <motion.div
            className={`${styles.statItem} glass-card glow-hover`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.icon}>{icon}</div>
            <div className={styles.value}>
                <AnimatedNumber value={value} suffix={suffix} />
            </div>
            <div className={styles.label}>{label}</div>
        </motion.div>
    );
}

interface StatsClientProps {
    stats: OrgStats;
}

export default function StatsClient({ stats }: StatsClientProps) {
    const statItems = [
        {
            value: stats.repos,
            label: "Repositories",
            icon: <FolderGit2 size={24} />,
        },
        {
            value: stats.stars,
            suffix: "+",
            label: "GitHub Stars",
            icon: <Star size={24} />,
        },
        {
            value: stats.followers,
            label: "Followers",
            icon: <Users size={24} />,
        },
    ];

    return (
        <section className={styles.stats}>
            <div className={styles.container}>
                {statItems.map((stat) => (
                    <StatItem
                        key={stat.label}
                        value={stat.value}
                        suffix={stat.suffix}
                        label={stat.label}
                        icon={stat.icon}
                    />
                ))}
            </div>
        </section>
    );
}
