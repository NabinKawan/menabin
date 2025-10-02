import React from "react";
import {motion, Transition} from "framer-motion";

/**
 * ConcentricSquareLoader
 * A Next.js / React component (single-file) that renders five concentric squares.
 * - Each inner square rotates continuously.
 * - Outer squares rotate with increasing delay (lag).
 * - Squares use different transform-origins so it looks like they're "resting" on
 *   different sides of their outer square.
 *
 * Props:
 *  - size: number (px) overall size of the outer container (default 160)
 *  - colors: array of color strings for the 5 squares (outermost to innermost)
 *  - speed: base rotation duration in seconds for the innermost square
 */

export default function ConcentricSquareLoader({
                                                   size = 160,
                                                   colors = ["#1f2937","#f97316", "#374151", "#4b5563", "#9ca3af"]
                                               }) {
    const sizes = [
        Math.round(size * 0.8),
        Math.round(size * 0.6),
        Math.round(size * 0.4),
        Math.round(size * 0.2),
        size
    ]

    const baseDuration = 3 // speed of each full rotation
    const stagger = 0.15 // lag between squares

    const transitions: Array<Transition> = sizes.map((_, i) => ({
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
        duration: baseDuration,
        delay: i * stagger,
    }));

    // const transitions:Array<Transition> = [
    //     {
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //         duration: 1,
    //         delay: 0.8,
    //     },
    //     {
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //         duration: 3,
    //         delay: 0.6,
    //     },
    //     {
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //         duration: 3,
    //         delay: 0.4,
    //     },
    //     {
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //         duration: 3,
    //         delay: 0.2,
    //     },
    //     {
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //         duration: 3,
    //         delay: 0.1,
    //     }
    // ]

    return (
        <div
            className="flex items-center justify-center"
            style={{width: size, height: size}}
        >
            <div className="relative" style={{width: size, height: size}}>
                {sizes.map((s, i) => (
                    <motion.div
                        key={i}
                        className="absolute border-2 box-border"
                        style={{
                            width: s,
                            height: s,
                            borderColor: colors[i] || "#000",
                            borderRadius: 6,
                            left: `calc(50% - ${s / 2}px)`,
                            top: `calc(50% - ${s / 2}px)`
                        }}
                        animate={{rotate: [0,360]}}
                        transition={transitions[i]}
                    />
                ))}
            </div>
        </div>
    );
}