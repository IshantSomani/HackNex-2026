import { useMemo } from "react";
import { motion } from "motion/react";

export default function SuccessPage() {
    const particlePositions = useMemo(
        () =>
            Array.from({ length: 14 }).map(() => ({
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                delayOffset: Math.random() * 0.15,
            })),
        []
    );

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 selection:bg-[#0B6EA8] selection:text-white">

            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-br from-[#eaf7ff] via-[#e8f5ee] to-[#f5f3ee]" />

            {/* Floating blurry blobs */}
            <div className="absolute top-[-18%] left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-[#0B6EA8]/18 blur-[130px] rounded-full animate-[float_9s_ease-in-out_infinite]" />
            <div className="absolute bottom-[-16%] right-[-10%] w-[350px] h-[350px] bg-[#0F9B6E]/18 blur-[110px] rounded-full animate-[float_11s_ease-in-out_infinite]" />

            {/* MAIN CONTENT */}
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col items-center text-center max-w-lg"
            >

                {/* Soft Glow Behind Icon */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 0.5, scale: 1.4 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute w-64 h-64 bg-green-200/50 rounded-full blur-[90px] translate-y-4 -z-10"
                />

                {/* Success Icon */}
                <motion.svg
                    width="160"
                    height="160"
                    viewBox="0 0 100 100"
                    className="relative drop-shadow-xl"
                >
                    {/* outer fill circle */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="#E8FFF2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.6, ease: "backOut" }}
                    />

                    {/* border circle */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="38"
                        stroke="#0F9B6E"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
                    />

                    {/* Checkmark */}
                    <motion.path
                        d="M30 52 L44 66 L70 38"
                        stroke="#0F9B6E"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.85, delay: 0.55, ease: "easeInOut" }}
                    />
                </motion.svg>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    className="text-3xl sm:text-4xl font-extrabold text-neutral-800 mt-8"
                >
                    Registration Successful!
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.28, duration: 0.6 }}
                    className="text-neutral-600 max-w-md mt-3 text-sm sm:text-base leading-relaxed"
                >
                    Your team is now registered for{" "}
                    <span className="font-semibold text-neutral-800">HackNex 2026</span>.
                    <br />
                    We’ll contact your team leader soon.
                </motion.p>

                {/* Particles */}
                {particlePositions.map((pos, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-green-500 rounded-full"
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{
                            opacity: [0, 1, 0],
                            x: pos.x,
                            y: pos.y,
                            scale: [0.3, 1.1, 0.3],
                        }}
                        transition={{
                            duration: 2,
                            delay: 0.5 + pos.delayOffset,
                            ease: "easeOut",
                        }}
                    />
                ))}

                {/* CTA */}
                <motion.a
                    href="/"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                    className="mt-10 px-7 py-3 rounded-lg bg-linear-to-r from-[#0B6EA8] to-[#0F9B6E] text-white font-semibold shadow-md hover:shadow-lg transition-all"
                >
                    Go Back Home
                </motion.a>

            </motion.div>

            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-14px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </div>
    );
}
