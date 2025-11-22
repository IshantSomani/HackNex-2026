/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import { useState, useRef } from "react";
import { getDirection } from "../lib/getDirection";
import { Link } from "react-router";

function DirectionHoverItem({ children, href, to }) {
    const [dir, setDir] = useState("top");
    const [hover, setHover] = useState(false);
    const ref = useRef(null);

    function handleEnter(e) {
        const direction = getDirection(e, ref.current);
        setDir(direction);
        setHover(true);
    }

    function handleLeave() {
        setHover(false);
    }

    const variants = {
        initial: { opacity: 0, y: 0, x: 0 },
        top: { opacity: 1, y: ["-100%", "0%"], x: 0 },
        bottom: { opacity: 1, y: ["100%", "0%"], x: 0 },
        left: { opacity: 1, x: ["-100%", "0%"], y: 0 },
        right: { opacity: 1, x: ["100%", "0%"], y: 0 },
    };

    return (
        <div
            ref={ref}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="relative overflow-hidden rounded-md cursor-pointer"
        >
            {/* Hover Background */}
            <motion.div
                variants={variants}
                animate={hover ? dir : "initial"}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 bg-white/10 backdrop-blur-md"
            />

            {/* Text Layer */}
            {href ? (
                <a
                    href={href}
                    className="relative block text-6xl md:text-7xl font-semibold text-neutral-200 p-3"
                >
                    {children}
                </a>
            ) : (
                <Link
                    to={to}
                    className="relative block text-6xl md:text-7xl font-semibold text-neutral-200 p-3"
                >
                    {children}
                </Link>
            )}
        </div>
    );
}

export default DirectionHoverItem;
