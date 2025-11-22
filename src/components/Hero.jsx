/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router";

const LOGO_SRC = "/assets/SangamUniversity.png";

// set event date/time here (server/local timezone)
const EVENT_DATE_ISO = "2026-02-10T00:00:00";

export default function Hero() {
    // === COUNTDOWN TIMER LOGIC ===
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    const prefersReduced = typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    const intervalRef = useRef(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const eventDate = new Date(EVENT_DATE_ISO).getTime();
        function computeTimeLeft() {
            setMounted(true);

            const now = Date.now();
            const diff = Math.max(0, eventDate - now);

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            setTimeLeft({
                days: String(days).padStart(2, "0"),
                hours: String(hours).padStart(2, "0"),
                minutes: String(minutes).padStart(2, "0"),
                seconds: String(seconds).padStart(2, "0"),
            });

            if (diff === 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        computeTimeLeft();

        // update every second
        intervalRef.current = setInterval(computeTimeLeft, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);


    // --- Motion variants (dramatic) ---
    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.12,
                delayChildren: 0.12,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 28, scale: 0.95, rotate: -3 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, // circ-like ease
        },
    };

    // Countdown card animates only once on mount (controlled via `mounted`)
    const cardVariant = {
        hidden: { opacity: 0, scale: 0.92, rotate: -4 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        },
    };

    // If user prefers reduced motion, disable variants
    const useMotion = !prefersReduced;


    return (
        <section id="hero" className="pb-12 selection:bg-[#0B6EA8] selection:text-white">
            {/* HERO SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-8">
                {/* Left side (animated) */}
                {useMotion ? (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate={mounted ? "visible" : "hidden"}
                        className="space-y-5"
                    >
                        <motion.p variants={item} className="text-neutral-600 text-sm font-medium">
                            Organized by Sangam University • Feb 2026
                        </motion.p>

                        <motion.h2 variants={item} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-black">
                            Build the Future.
                            <br />
                            Unleash Your Creativity at <span className="text-[#0B6EA8]">HackNex</span>
                        </motion.h2>

                        <motion.p variants={item} className="text-lg text-neutral-700 max-w-xl">
                            Join the ultimate coding challenge at {" "}
                            <motion.span
                                initial={{ backgroundPosition: "0% 50%" }}
                                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="bg-linear-to-r from-[#0B6EA8] via-[#0F9B6E] to-[#0B6EA8] text-transparent bg-clip-text font-semibold bg-size-[200%_200%]"
                            >
                                Sangam University
                            </motion.span>. Collaborate, innovate, and bring your ideas to life within 36 hours.
                        </motion.p>

                        <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
                            <Link to="/register" className="px-6 py-3 bg-black text-white rounded-md font-semibold hover:bg-neutral-800 transition shrink-0">
                                Register Now
                            </Link>
                            <Link to="/ps" className="px-6 py-3 border border-neutral-400 text-black rounded-md font-semibold hover:bg-neutral-200 transition">
                                View Problem Statements
                            </Link>
                        </motion.div>
                    </motion.div>
                ) : (
                    <div className="space-y-5">
                        <p className="text-neutral-600 text-sm font-medium">Organized by Sangam University • Feb 2026</p>
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-black">
                            Build the Future.
                            <br />
                            Unleash Your Creativity at <span className="text-[#0B6EA8]">HackNex</span>
                        </h2>
                        <p className="text-lg text-neutral-700 max-w-xl">
                            Join the ultimate coding challenge at {" "}
                            <motion.span
                                initial={{ backgroundPosition: "0% 50%" }}
                                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="bg-linear-to-r from-[#0B6EA8] via-[#0F9B6E] to-[#0B6EA8] text-transparent bg-clip-text font-semibold bg-size-[200%_200%]"
                            >
                                Sangam University
                            </motion.span>. Collaborate, innovate, and bring your ideas to life within 36 hours.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-2">
                            <a href="#register" className="px-6 py-3 bg-black text-white rounded-md font-semibold hover:bg-neutral-800 transition shrink-0">
                                Register Now
                            </a>
                            <a href="#problems" className="px-6 py-3 border border-neutral-400 text-black rounded-md font-semibold hover:bg-neutral-200 transition">
                                View Problem Statements
                            </a>
                        </div>
                    </div>
                )}

                {/* Right: Countdown card (animated once) */}
                {useMotion ? (
                    <motion.div
                        variants={cardVariant}
                        initial="hidden"
                        animate={mounted ? "visible" : "hidden"}
                        className="rounded-xl shadow-xl border border-neutral-300/40 bg-white p-6 sm:p-8 ring-1 ring-black/5"
                        aria-live="polite"
                    >
                        <h3 className="text-[1.35rem] sm:text-2xl font-bold text-black mb-4">Upcoming Event Countdown</h3>

                        <div className="grid grid-cols-4 gap-3 sm:gap-4 text-center">
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.days}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Days</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.hours}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Hours</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.minutes}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Minutes</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.seconds}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Seconds</p>
                            </div>
                        </div>

                        <p className="mt-4 sm:mt-6 text-neutral-600 text-sm">Event starts on <strong>Feb 10, 2026</strong></p>
                    </motion.div>
                ) : (
                    <div className="rounded-xl shadow-xl border border-neutral-300/40 bg-white p-6 sm:p-8" aria-live="polite">
                        <h3 className="text-2xl font-bold text-black mb-4">Upcoming Event Countdown</h3>
                        <div className="grid grid-cols-4 gap-3 sm:gap-4 text-center">
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.days}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Days</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.hours}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Hours</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.minutes}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Minutes</p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B6EA8]">{timeLeft.seconds}</p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700">Seconds</p>
                            </div>
                        </div>
                        <p className="mt-4 sm:mt-6 text-neutral-600 text-sm">Event starts on <strong>Feb 10, 2026</strong></p>
                    </div>
                )}
            </div>

        </section>
    );
}