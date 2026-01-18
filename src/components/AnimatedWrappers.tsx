"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { ReactNode, CSSProperties } from "react";

// Minimal client components - only handles animations
// Content is passed from server component for SSR

// Use any for animation props to avoid strict framer-motion type conflicts
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnimationProps = any;

interface AnimatedDivProps {
    children: ReactNode;
    className?: string;
    initial?: AnimationProps;
    animate?: AnimationProps;
    whileInView?: AnimationProps;
    viewport?: { once?: boolean; margin?: string };
    transition?: AnimationProps;
    style?: CSSProperties;
}

interface AnimatedSpanProps {
    children: ReactNode;
    className?: string;
    initial?: AnimationProps;
    animate?: AnimationProps;
    transition?: AnimationProps;
    style?: CSSProperties;
}

interface AnimatedTextProps {
    children: ReactNode;
    className?: string;
    initial?: AnimationProps;
    animate?: AnimationProps;
    transition?: AnimationProps;
}

export function AnimatedDiv({
    children,
    className,
    initial = { opacity: 0, y: 20 },
    animate,
    whileInView,
    viewport = { once: true },
    transition = { duration: 0.5 },
    style,
}: AnimatedDivProps) {
    if (whileInView) {
        return (
            <motion.div
                className={className}
                initial={initial}
                whileInView={whileInView}
                viewport={viewport}
                transition={transition}
                style={style}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <motion.div
            className={className}
            initial={initial}
            animate={animate}
            transition={transition}
            style={style}
        >
            {children}
        </motion.div>
    );
}

export function AnimatedSpan({
    children,
    className,
    initial = { opacity: 0, x: -10 },
    animate = { opacity: 1, x: 0 },
    transition,
    style,
}: AnimatedSpanProps) {
    return (
        <motion.span
            className={className}
            initial={initial}
            animate={animate}
            transition={transition}
            style={style}
        >
            {children}
        </motion.span>
    );
}

export function AnimatedH1({
    children,
    className,
    initial = { opacity: 0, y: 30 },
    animate = { opacity: 1, y: 0 },
    transition = { duration: 0.6 },
}: AnimatedTextProps) {
    return (
        <motion.h1
            className={className}
            initial={initial}
            animate={animate}
            transition={transition}
        >
            {children}
        </motion.h1>
    );
}

export function AnimatedP({
    children,
    className,
    initial = { opacity: 0, y: 20 },
    animate = { opacity: 1, y: 0 },
    transition = { duration: 0.6 },
}: AnimatedTextProps) {
    return (
        <motion.p
            className={className}
            initial={initial}
            animate={animate}
            transition={transition}
        >
            {children}
        </motion.p>
    );
}
